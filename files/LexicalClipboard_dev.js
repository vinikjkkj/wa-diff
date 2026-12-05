__d(
  "LexicalClipboard.dev",
  [
    "Lexical",
    "LexicalExtensionGetExtensionDependency",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalHtml",
    "LexicalSelection",
    "LexicalUtils",
  ],
  function $module_LexicalClipboard_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function isWithinComposedTree(node, rootElement) {
      for (var current = node; current !== null; ) {
        if (current === rootElement) {
          return true;
        }
        current = require("Lexical").getParentElement(current);
      }
      return false;
    }

    function findTextOffsetAtPoint(x, y, container, doc) {
      var range = doc.createRange();
      var vDist = function vDist(r) {
        return y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0;
      };
      var hDist = function hDist(r) {
        return x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
      };

      var walker = doc.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      var bestNode = null;
      var bestV = Infinity;
      var bestH = Infinity;
      for (var n = walker.nextNode(); n; n = walker.nextNode()) {
        range.selectNodeContents(n);
        for (var r of range.getClientRects()) {
          var v = vDist(r);
          var h = hDist(r);
          if (v < bestV || (v === bestV && h < bestH)) {
            bestV = v;
            bestH = h;
            bestNode = n;
          }
        }
      }
      if (bestNode === null) {
        return null;
      }

      var bestOffset = 0;
      var offV = Infinity;
      var offH = Infinity;
      for (var i = 0; i <= bestNode.length; i++) {
        range.setStart(bestNode, i);
        range.collapse(true);
        var _r = range.getBoundingClientRect();
        var _v = vDist(_r);
        var _h = Math.abs(x - _r.left);
        if (_v < offV || (_v === offV && _h < offH)) {
          offV = _v;
          offH = _h;
          bestOffset = i;
        }
      }
      return {
        node: bestNode,
        offset: bestOffset,
      };
    }

    function caretFromPoint(x, y, rootElement) {
      if (rootElement === void 0) {
        rootElement = null;
      }
      var doc = require("Lexical").getRootOwnerDocument(rootElement);
      var shadowRoots = rootElement
        ? require("Lexical").getDOMShadowRoots(rootElement)
        : [];
      var hasShadow = rootElement !== null && shadowRoots.length > 0;

      if (hasShadow && typeof doc.caretPositionFromPoint === "function") {
        var caretPosition = doc.caretPositionFromPoint(x, y, {
          shadowRoots: shadowRoots,
        });
        if (
          caretPosition !== null &&
          isWithinComposedTree(caretPosition.offsetNode, rootElement)
        ) {
          return {
            node: caretPosition.offsetNode,
            offset: caretPosition.offset,
          };
        }
      }

      if (hasShadow) {
        var rootNode = rootElement.getRootNode();
        if (require("Lexical").isDOMShadowRoot(rootNode)) {
          var element = rootNode.elementFromPoint(x, y);
          if (element !== null && rootElement.contains(element)) {
            var result = findTextOffsetAtPoint(x, y, element, doc);
            if (result !== null) {
              return result;
            }
          }
        }
      }

      if (typeof doc.caretRangeFromPoint === "function") {
        var range = doc.caretRangeFromPoint(x, y);
        if (range === null) {
          return null;
        }
        return {
          node: range.startContainer,
          offset: range.startOffset,
        };
      } else if (typeof doc.caretPositionFromPoint === "function") {
        var _caretPosition = doc.caretPositionFromPoint(x, y);
        if (_caretPosition === null) {
          return null;
        }
        return {
          node: _caretPosition.offsetNode,
          offset: _caretPosition.offset,
        };
      }
      return null;
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var DEFAULT_IMPORT_MIME_TYPE_PRIORITY = {
      "application/x-lexical-editor": 0,
      "text/html": 10,
      "text/plain": 20,
      "text/uri-list": 30,
    };
    function trustHTML(html) {
      if (window.trustedTypes && window.trustedTypes.createPolicy) {
        var policy = window.trustedTypes.createPolicy("Lexical", {
          createHTML: function createHTML(input) {
            return input;
          },
        });
        return policy.createHTML(html);
      }
      return html;
    }

    var $defaultLexicalEditorImporter = function $defaultLexicalEditorImporter(
      data,
      selection,
      $next,
    ) {
      try {
        var editor = require("Lexical").$getEditor();
        var payload = JSON.parse(data);
        if (
          payload &&
          payload.namespace === editor._config.namespace &&
          Array.isArray(payload.nodes)
        ) {
          var nodes = $generateNodesFromSerializedNodes(payload.nodes);
          $insertGeneratedNodes(editor, nodes, selection);
          return true;
        }
      } catch (error) {
        console.error(error);
      }
      return $next();
    };

    var $defaultHtmlImporter = function $defaultHtmlImporter(
      data,
      selection,
      $next,
    ) {
      try {
        var editor = require("Lexical").$getEditor();
        var parser = new DOMParser();
        var dom = parser.parseFromString(trustHTML(data), "text/html");
        var nodes = require("LexicalHtml").$generateNodesFromDOM(editor, dom);
        $insertGeneratedNodes(editor, nodes, selection);
        return true;
      } catch (error) {
        console.error(error);
        return $next();
      }
    };

    var $defaultPlainTextImporter = function $defaultPlainTextImporter(
      data,
      selection,
    ) {
      if (!require("Lexical").$isRangeSelection(selection)) {
        selection.insertRawText(data);
        return true;
      }

      if (selection !== require("Lexical").$getSelection()) {
        require("Lexical").$setSelection(selection);
      }
      var withCurrentRange = function withCurrentRange(fn) {
        var cur = require("Lexical").$getSelection();
        if (require("Lexical").$isRangeSelection(cur)) {
          fn(cur);
        }
      };
      require("Lexical").tokenizeRawText(data, {
        linebreak: function linebreak() {
          return withCurrentRange(function (cur) {
            return cur.insertParagraph();
          });
        },
        tab: function tab() {
          return withCurrentRange(function (cur) {
            return cur.insertNodes([require("Lexical").$createTabNode()]);
          });
        },
        text: function text(part) {
          return withCurrentRange(function (cur) {
            return cur.insertText(part);
          });
        },
      });
      return true;
    };

    var DEFAULT_IMPORT_MIME_TYPE = {
      "application/x-lexical-editor": [$defaultLexicalEditorImporter],
      "text/html": [$defaultHtmlImporter],
      "text/plain": [$defaultPlainTextImporter],

      "text/uri-list": [$defaultPlainTextImporter],
    };

    function $callImportMimeTypeFunctionStack(
      fns,
      data,
      selection,
      dataTransfer,
    ) {
      if (!fns) {
        return false;
      }
      var _callAt = function callAt(i, currentData, currentSelection) {
        return fns[i]
          ? fns[i](
              currentData,
              currentSelection,
              function (nextData, nextSelection) {
                if (nextData === void 0) {
                  nextData = currentData;
                }
                if (nextSelection === void 0) {
                  nextSelection = currentSelection;
                }
                return _callAt(i - 1, nextData, nextSelection);
              },
              dataTransfer,
            )
          : false;
      };
      return _callAt(fns.length - 1, data, selection);
    }

    function orderedMimeTypes(config) {
      var mimes = Object.keys(config.$importMimeType).filter(function (k) {
        return config.$importMimeType[k] !== undefined;
      });
      return mimes.sort(function (a, b) {
        var wa = config.priority[a];
        var wb = config.priority[b];
        if (wa === undefined && wb === undefined) {
          return a < b ? -1 : a > b ? 1 : 0;
        }
        if (wa === undefined) {
          return 1;
        }
        if (wb === undefined) {
          return -1;
        }
        return wa - wb;
      });
    }
    function $runImport(config, dataTransfer, selection) {
      var plainString = dataTransfer.getData("text/plain");
      for (var mime of orderedMimeTypes(config)) {
        var data = dataTransfer.getData(mime);
        if (!data) {
          continue;
        }
        if (mime === "text/html" && data === plainString) {
          continue;
        }
        if (
          $callImportMimeTypeFunctionStack(
            config.$importMimeType[mime],
            data,
            selection,
            dataTransfer,
          )
        ) {
          return true;
        }
      }
      return false;
    }
    var DEFAULT_OUTPUT = {
      $importMimeType: DEFAULT_IMPORT_MIME_TYPE,
      $insertDataTransfer: function $insertDataTransfer(
        dataTransfer,
        selection,
      ) {
        return $runImport(
          {
            $importMimeType: DEFAULT_IMPORT_MIME_TYPE,
            priority: DEFAULT_IMPORT_MIME_TYPE_PRIORITY,
          },
          dataTransfer,
          selection,
        );
      },
      priority: DEFAULT_IMPORT_MIME_TYPE_PRIORITY,
    };

    function $getImportOutput() {
      var dep =
        require("LexicalExtensionGetExtensionDependency").$getPeerDependency(
          ClipboardImportExtension.name,
        );
      return dep ? dep.output : DEFAULT_OUTPUT;
    }

    var ClipboardImportExtension = {
      build: function build(_editor, config) {
        return {
          $importMimeType: config.$importMimeType,
          $insertDataTransfer: function $insertDataTransfer(
            dataTransfer,
            selection,
          ) {
            return $runImport(config, dataTransfer, selection);
          },
          priority: config.priority,
        };
      },
      config: {
        $importMimeType: DEFAULT_IMPORT_MIME_TYPE,
        priority: DEFAULT_IMPORT_MIME_TYPE_PRIORITY,
      },
      mergeConfig: function mergeConfig(config, partial) {
        var merged = require("Lexical").shallowMergeConfig(config, partial);
        if (partial.$importMimeType) {
          var $importMimeType = babelHelpers["extends"](
            {},
            config.$importMimeType,
          );

          for (var _ref2 of Object.entries(partial.$importMimeType)) {
            var k = _ref2[0];
            var v = _ref2[1];
            if (v) {
              var prev = $importMimeType[k];
              $importMimeType[k] = prev
                ? [].concat(Array.from(prev), Array.from(v))
                : v;
            }
          }
          merged.$importMimeType = $importMimeType;
        }
        if (partial.priority) {
          merged.priority = babelHelpers["extends"](
            {},
            config.priority,
            partial.priority,
          );
        }
        return merged;
      },
      name: "@lexical/clipboard/Import",
    };

    var ClipboardDOMImportExtension = {
      dependencies: [
        require("LexicalHtml").CoreImportExtension,
        [
          ClipboardImportExtension,
          {
            $importMimeType: {
              "text/html": [
                function (html, selection, _$next, dataTransfer) {
                  var _require_LexicalHtml;
                  var parser = new DOMParser();
                  var dom = parser.parseFromString(
                    trustHTML(html),
                    "text/html",
                  );
                  var nodes =
                    (_require_LexicalHtml = require("LexicalHtml")).$generateNodesFromDOMViaExtension(
                      dom,
                      {
                        context: [
                          _require_LexicalHtml.contextValue(
                            _require_LexicalHtml.ImportSource,
                            "paste",
                          ),
                          _require_LexicalHtml.contextValue(
                            _require_LexicalHtml.ImportSourceDataTransfer,
                            dataTransfer,
                          ),
                        ],
                      },
                    );
                  $insertGeneratedNodes(
                    require("Lexical").$getEditor(),
                    nodes,
                    selection,
                  );
                  return true;
                },
              ],
            },
          },
        ],
      ],
      name: "@lexical/clipboard/DOMImport",
    };

    function $getHtmlContent(editor, selection) {
      if (selection === void 0) {
        selection = require("Lexical").$getSelection();
      }
      if (selection == null) {
        {
          formatDevErrorMessage("Expected valid LexicalSelection");
        }
      }

      if (
        (require("Lexical").$isRangeSelection(selection) &&
          selection.isCollapsed()) ||
        selection.getNodes().length === 0
      ) {
        return "";
      }
      return require("LexicalHtml").$generateHtmlFromNodes(editor, selection);
    }

    function $getLexicalContent(editor, selection) {
      if (selection === void 0) {
        selection = require("Lexical").$getSelection();
      }
      if (selection == null) {
        {
          formatDevErrorMessage("Expected valid LexicalSelection");
        }
      }

      if (
        (require("Lexical").$isRangeSelection(selection) &&
          selection.isCollapsed()) ||
        selection.getNodes().length === 0
      ) {
        return null;
      }
      return JSON.stringify($generateJSONFromSelectedNodes(editor, selection));
    }

    function $insertDataTransferForPlainText(dataTransfer, selection) {
      var text =
        dataTransfer.getData("text/plain") ||
        dataTransfer.getData("text/uri-list");
      if (text != null) {
        selection.insertRawText(text);
      }
    }

    function $insertDataTransferForRichText(dataTransfer, selection, _editor) {
      $getImportOutput().$insertDataTransfer(dataTransfer, selection);
    }
    var LEXICAL_DRAG_MIME_TYPE = "application/x-lexical-drag";

    function $writeDragSourceToDataTransfer(dataTransfer, editor) {
      var marker = {
        editorKey: editor.getKey(),
      };
      dataTransfer.setData(LEXICAL_DRAG_MIME_TYPE, JSON.stringify(marker));
    }
    function isLexicalDragMarker(value) {
      return (
        value !== null &&
        typeof value === "object" &&
        "editorKey" in value &&
        typeof value.editorKey === "string"
      );
    }
    function readDragMarker(dataTransfer) {
      var raw = dataTransfer.getData(LEXICAL_DRAG_MIME_TYPE);
      if (!raw) {
        return null;
      }
      var parsed;
      try {
        parsed = JSON.parse(raw);
      } catch (_unused) {
        return null;
      }
      return isLexicalDragMarker(parsed) ? parsed : null;
    }
    function findEditorRootByKey(key, doc) {
      for (var el of require("Lexical").findAllLexicalElementsDeep(doc)) {
        var editor = require("Lexical").getEditorPropertyFromDOMNode(el);
        if (
          require("Lexical").isLexicalEditor(editor) &&
          editor.getKey() === key &&
          require("Lexical").isHTMLElement(el)
        ) {
          return el;
        }
      }
      return null;
    }
    function $resolveDropPointCaret(event, editor) {
      var hit = caretFromPoint(
        event.clientX,
        event.clientY,
        editor.getRootElement(),
      );
      if (hit === null) {
        return null;
      }
      var node = require("Lexical").$getNearestNodeFromDOMNode(hit.node);
      if (node === null) {
        return null;
      }
      if (require("Lexical").$isTextNode(node)) {
        return require("Lexical").$getTextPointCaret(node, "next", hit.offset);
      }
      var parent = node.getParent();
      if (require("Lexical").$isElementNode(node)) {
        var dom = editor.getElementByKey(node.getKey());
        if (dom === null) {
          return null;
        }
        var slot = require("Lexical").$getDOMSlot(node, dom, editor);
        return hit.node === slot.element || parent
          ? require("Lexical").$getChildCaretAtIndex.apply(
              require("Lexical"),
              Array.from(
                slot.resolveChildIndex(node, dom, hit.node, hit.offset),
              ).concat(["next"]),
            )
          : null;
      }
      return (
        parent &&
        require("Lexical").$getChildCaretAtIndex(
          parent,
          node.getIndexWithinParent() + 1,
          "next",
        )
      );
    }

    function $normalizeDropBoundary(point) {
      var caret = point;
      if (require("Lexical").$isTextPointCaret(caret)) {
        if (caret.offset === 0) {
          caret = require("Lexical").$rewindSiblingCaret(
            caret.getSiblingCaret(),
          );
        } else if (caret.offset === caret.origin.getTextContentSize()) {
          caret = caret.getSiblingCaret();
        } else {
          return caret;
        }
      }
      for (;;) {
        var parent = caret.getParentAtCaret();
        if (parent === null || !parent.isInline() || parent.isShadowRoot()) {
          return caret;
        }
        if (require("Lexical").$isChildCaret(caret)) {
          caret = require("Lexical").$rewindSiblingCaret(
            require("Lexical").$getSiblingCaret(parent, "next"),
          );
        } else if (caret.getNodeAtCaret() === null) {
          caret = require("Lexical").$getSiblingCaret(parent, "next");
        } else {
          return caret;
        }
      }
    }
    function $isDropCaretInsideSelection(dropCaret, selection) {
      var _Lexical$$getCaretRan = require("Lexical").$getCaretRangeInDirection(
          require("Lexical").$caretRangeFromSelection(selection),
          "next",
        ),
        start = _Lexical$$getCaretRan.anchor,
        end = _Lexical$$getCaretRan.focus;
      var drop = $normalizeDropBoundary(dropCaret);
      return (
        require("Lexical").$comparePointCaretNext(
          $normalizeDropBoundary(start),
          drop,
        ) <= 0 &&
        require("Lexical").$comparePointCaretNext(
          drop,
          $normalizeDropBoundary(end),
        ) <= 0
      );
    }
    function $doDrop(event, editor, $insertDataTransfer) {
      var dataTransfer = event.dataTransfer;
      if (dataTransfer === null) {
        return false;
      }

      var marker = readDragMarker(dataTransfer);
      if (marker === null) {
        return false;
      }
      var dropCaret = $resolveDropPointCaret(event, editor);
      if (dropCaret === null) {
        return false;
      }
      var isSameEditorDrag = marker.editorKey === editor.getKey();
      var currentSelection = require("Lexical").$getSelection();
      if (isSameEditorDrag) {
        if (
          !require("Lexical").$isRangeSelection(currentSelection) ||
          currentSelection.isCollapsed()
        ) {
          return false;
        }
        if ($isDropCaretInsideSelection(dropCaret, currentSelection)) {
          event.preventDefault();
          return true;
        }
      }

      var normalizedDropCaret = require("Lexical").$normalizeCaret(dropCaret);
      var stableDropCaret = require("Lexical").$isTextPointCaret(
        normalizedDropCaret,
      )
        ? require("Lexical").$splitAtPointCaretNext(normalizedDropCaret)
        : normalizedDropCaret;
      if (stableDropCaret === null) {
        return false;
      }
      var oppositeDropCaret = stableDropCaret.getFlipped();
      if (
        isSameEditorDrag &&
        require("Lexical").$isRangeSelection(currentSelection)
      ) {
        currentSelection.removeText();
      }

      var insertCaret = stableDropCaret.origin.isAttached()
        ? stableDropCaret
        : oppositeDropCaret;
      if (!insertCaret.origin.isAttached()) {
        formatDevErrorMessage(
          "$doDrop: drop position was removed by source deletion",
        );
      }
      var dropSelection = require("Lexical").$setSelectionFromCaretRange(
        require("Lexical").$getCollapsedCaretRange(insertCaret),
      );
      $insertDataTransfer(dataTransfer, dropSelection, editor);
      if (!isSameEditorDrag) {
        var rootElement = editor.getRootElement();
        var doc = rootElement ? rootElement.ownerDocument : null;
        var sourceRoot = doc
          ? findEditorRootByKey(marker.editorKey, doc)
          : null;
        if (sourceRoot !== null) {
          sourceRoot.dispatchEvent(
            new InputEvent("beforeinput", {
              bubbles: true,
              cancelable: true,
              inputType: "deleteByDrag",
            }),
          );
        }
      }
      event.preventDefault();
      return true;
    }

    function $handleRichTextDrop(event, editor) {
      return $doDrop(event, editor, $insertDataTransferForRichText);
    }

    function $handlePlainTextDrop(event, editor) {
      return $doDrop(event, editor, function (dataTransfer, selection) {
        return $insertDataTransferForPlainText(dataTransfer, selection);
      });
    }

    function $insertGeneratedNodes(editor, nodes, selection) {
      if (
        !editor.dispatchCommand(
          require("Lexical").SELECTION_INSERT_CLIPBOARD_NODES_COMMAND,
          {
            nodes: nodes,
            selection: selection,
          },
        )
      ) {
        selection.insertNodes(nodes);
        $updateSelectionOnInsert(selection);
      }
      return;
    }
    function $updateSelectionOnInsert(selection) {
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        var anchor = selection.anchor;
        var nodeToInspect = null;
        var anchorCaret = require("Lexical").$caretFromPoint(
          anchor,
          "previous",
        );
        if (anchorCaret) {
          if (require("Lexical").$isTextPointCaret(anchorCaret)) {
            nodeToInspect = anchorCaret.origin;
          } else {
            var range = require("Lexical").$getCaretRange(
              anchorCaret,
              require("Lexical")
                .$getChildCaret(require("Lexical").$getRoot(), "next")
                .getFlipped(),
            );
            for (var caret of range) {
              if (require("Lexical").$isTextNode(caret.origin)) {
                nodeToInspect = caret.origin;
                break;
              } else if (
                require("Lexical").$isElementNode(caret.origin) &&
                !caret.origin.isInline()
              ) {
                break;
              }
            }
          }
        }
        if (nodeToInspect && require("Lexical").$isTextNode(nodeToInspect)) {
          var newFormat = nodeToInspect.getFormat();
          var newStyle = nodeToInspect.getStyle();
          if (selection.format !== newFormat || selection.style !== newStyle) {
            selection.format = newFormat;
            selection.style = newStyle;
            selection.dirty = true;
          }
        }
      }
    }

    function $appendNodesToJSON(editor, selection, currentNode, targetArray) {
      if (targetArray === void 0) {
        targetArray = [];
      }
      var shouldInclude =
        selection !== null ? currentNode.isSelected(selection) : true;

      var shouldExclude =
        require("Lexical").$isElementNode(currentNode) &&
        currentNode.excludeFromCopy("clone");
      var target = currentNode;
      if (selection !== null && require("Lexical").$isTextNode(target)) {
        target = require("LexicalSelection").$sliceSelectedTextNodeContent(
          selection,
          target,
          "clone",
        );
      }

      var serializedNode = require("Lexical").$exportNodeJSON(target);

      var children = require("Lexical").$isElementNode(target)
        ? target.getChildren()
        : [];
      var childTarget = serializedNode.children || [];
      if (
        require("Lexical").$isTextNode(target) &&
        target.getTextContentSize() === 0
      ) {
        shouldInclude = false;
      }

      var childSelection =
        shouldInclude &&
        require("Lexical").$isNodeSelection(selection) &&
        require("Lexical").$isElementNode(currentNode)
          ? null
          : selection;
      for (var i = 0; i < children.length; i++) {
        var childNode = children[i];
        var shouldIncludeChild = $appendNodesToJSON(
          editor,
          childSelection,
          childNode,
          childTarget,
        );
        if (
          !shouldInclude &&
          require("Lexical").$isElementNode(currentNode) &&
          shouldIncludeChild &&
          currentNode.extractWithChild(childNode, selection, "clone")
        ) {
          shouldInclude = true;
        }
      }

      if (shouldInclude && !shouldExclude) {
        var slotNames = require("Lexical").$getSlotNames(target);
        if (slotNames.length > 0) {
          var serializedSlots = {};
          for (var name of slotNames) {
            var slotNode = require("Lexical").$getSlot(target, name);
            if (!(slotNode !== null)) {
              formatDevErrorMessage(
                "LexicalNode: Node " +
                  target.constructor.name +
                  ' has slot "' +
                  name +
                  '" but it resolved to no node during export.',
              );
            }
            var slotArray = [];
            $appendNodesToJSON(editor, null, slotNode, slotArray);

            if (
              !(
                slotArray.length === 1 &&
                !(
                  require("Lexical").$isElementNode(slotNode) &&
                  slotNode.excludeFromCopy("clone")
                )
              )
            ) {
              formatDevErrorMessage(
                'LexicalNode: slot "' +
                  name +
                  '" on ' +
                  target.constructor.name +
                  " did not serialize to exactly the slot value node (got " +
                  String(slotArray.length) +
                  " nodes); a slot value must not be excluded from copy.",
              );
            }
            serializedSlots[name] = slotArray[0];
          }
          serializedNode.$slots = serializedSlots;
        }
      }
      if (shouldInclude && !shouldExclude) {
        targetArray.push(serializedNode);
      } else {
        for (var _i = 0; _i < childTarget.length; _i++) {
          targetArray.push(childTarget[_i]);
        }
      }
      return shouldInclude;
    }

    function $generateJSONFromSelectedNodes(editor, selection) {
      var nodes = [];
      var root = require("Lexical").$getRoot();

      var slotFrame = require("Lexical").$getSelectionSlotFrame(selection);
      var topLevelChildren = (
        require("Lexical").$isElementNode(slotFrame) ? slotFrame : root
      ).getChildren();
      require("Lexical").INTERNAL_$withExportMemo(function () {
        for (var i = 0; i < topLevelChildren.length; i++) {
          var topLevelNode = topLevelChildren[i];
          $appendNodesToJSON(editor, selection, topLevelNode, nodes);
        }
      });
      return {
        namespace: editor._config.namespace,
        nodes: nodes,
      };
    }

    function $generateNodesFromSerializedNodes(serializedNodes) {
      var nodes = [];
      for (var serializedNode of serializedNodes) {
        nodes.push(require("Lexical").$parseSerializedNode(serializedNode));
      }
      return nodes;
    }
    var EVENT_LATENCY = 50;
    var clipboardEventTimeout = null;

    async function copyToClipboard(editor, event, data) {
      if (clipboardEventTimeout !== null) {
        return false;
      }
      if (event !== null) {
        return new Promise(function (resolve, reject) {
          editor.update(function () {
            resolve($copyToClipboardEvent(editor, event, data));
          });
        });
      }
      var rootElement = editor.getRootElement();
      var editorWindow = editor._window || window;
      var windowDocument = editorWindow.document;
      var domSelection = require("Lexical").getDOMSelection(editorWindow);
      if (rootElement === null || domSelection === null) {
        return false;
      }
      var element = windowDocument.createElement("span");
      element.style.position = "fixed";
      element.style.top = "-1000px";
      element.append(windowDocument.createTextNode("#"));
      rootElement.append(element);
      var range = windowDocument.createRange();
      range.setStart(element, 0);
      range.setEnd(element, 1);
      domSelection.removeAllRanges();
      domSelection.addRange(range);
      return new Promise(function (resolve, reject) {
        var removeListener = editor.registerCommand(
          require("Lexical").COPY_COMMAND,
          function (secondEvent) {
            if (
              require("LexicalUtils").objectKlassEquals(
                secondEvent,
                ClipboardEvent,
              )
            ) {
              removeListener();
              if (clipboardEventTimeout !== null) {
                editorWindow.clearTimeout(clipboardEventTimeout);
                clipboardEventTimeout = null;
              }
              resolve($copyToClipboardEvent(editor, secondEvent, data));
            }

            return true;
          },
          require("Lexical").COMMAND_PRIORITY_CRITICAL,
        );

        clipboardEventTimeout = editorWindow.setTimeout(function () {
          removeListener();
          clipboardEventTimeout = null;
          resolve(false);
        }, EVENT_LATENCY);
        windowDocument.execCommand("copy");
        element.remove();
      });
    }

    function $copyToClipboardEvent(editor, event, data) {
      if (data === undefined) {
        var domSelection = require("Lexical").getDOMSelection(editor._window);
        var selection = require("Lexical").$getSelection();
        if (!selection || selection.isCollapsed()) {
          return false;
        }
        if (!domSelection) {
          return false;
        }
        var points = require("Lexical").getDOMSelectionPoints(
          domSelection,
          editor.getRootElement(),
        );
        var anchorDOM = points.anchorNode;
        var focusDOM = points.focusNode;
        if (
          anchorDOM !== null &&
          focusDOM !== null &&
          !require("Lexical").isSelectionWithinEditor(
            editor,
            anchorDOM,
            focusDOM,
          )
        ) {
          return false;
        }
        data = $getClipboardDataFromSelection(selection);
      }
      event.preventDefault();
      var clipboardData = event.clipboardData;
      if (clipboardData === null) {
        return false;
      }
      setLexicalClipboardDataTransfer(clipboardData, data);
      return true;
    }
    var clipboardDataFunctions = [
      ["text/html", $getHtmlContent],
      ["application/x-lexical-editor", $getLexicalContent],
    ];

    function $getClipboardDataFromSelection(selection) {
      if (selection === void 0) {
        selection = require("Lexical").$getSelection();
      }
      return $getClipboardDataWithConfigFromSelection(
        $getExportConfig(),
        selection,
      );
    }

    function setLexicalClipboardDataTransfer(clipboardData, data) {
      for (var _ref4 of clipboardDataFunctions) {
        var k = _ref4[0];
        if (data[k] === undefined) {
          clipboardData.setData(k, "");
        }
      }
      for (var _k in data) {
        var v = data[_k];
        if (v !== undefined) {
          clipboardData.setData(_k, v);
        }
      }
    }

    function $getExportConfig(editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          GetClipboardDataExtension.name,
        );
      return dep ? dep.output : DEFAULT_EXPORT_MIME_TYPE;
    }
    var DEFAULT_EXPORT_MIME_TYPE = {
      "application/x-lexical-editor": [
        function (sel, next) {
          return sel
            ? $getLexicalContent(require("Lexical").$getEditor(), sel)
            : next();
        },
      ],
      "text/html": [
        function (sel, next) {
          return sel
            ? $getHtmlContent(require("Lexical").$getEditor(), sel)
            : next();
        },
      ],
      "text/plain": [
        function (sel, next) {
          return sel ? sel.getTextContent() : next();
        },
      ],
    };
    function $getClipboardDataWithConfigFromSelection(
      $exportMimeType,
      selection,
    ) {
      var clipboardData = {
        "text/plain": "",
      };
      for (var _ref6 of Object.entries($exportMimeType)) {
        var k = _ref6[0];
        var fns = _ref6[1];
        if (fns) {
          var v = callExportMimeTypeFunctionStack(fns, selection);
          if (v !== null) {
            clipboardData[k] = v;
          }
        }
      }
      return clipboardData;
    }
    function callExportMimeTypeFunctionStack(fns, selection) {
      var _callAt2 = function callAt(i) {
        return fns[i] ? fns[i](selection, _callAt2.bind(null, i - 1)) : null;
      };
      return _callAt2(fns.length - 1);
    }

    function $exportMimeTypeFromSelection(mimeType, selection) {
      if (selection === void 0) {
        selection = require("Lexical").$getSelection();
      }
      return callExportMimeTypeFunctionStack(
        $getExportConfig()[mimeType] || [],
        selection,
      );
    }

    var GetClipboardDataExtension = {
      build: function build(editor, config, state) {
        return config.$exportMimeType;
      },
      config: {
        $exportMimeType: DEFAULT_EXPORT_MIME_TYPE,
      },
      mergeConfig: function mergeConfig(config, partial) {
        var merged = require("Lexical").shallowMergeConfig(config, partial);
        if (partial.$exportMimeType) {
          var $exportMimeType = babelHelpers["extends"](
            {},
            config.$exportMimeType,
          );

          for (var _ref8 of Object.entries(partial.$exportMimeType)) {
            var k = _ref8[0];
            var v = _ref8[1];
            if (v) {
              var prev = $exportMimeType[k];
              $exportMimeType[k] = prev
                ? [].concat(Array.from(prev), Array.from(v))
                : v;
            }
          }
          merged.$exportMimeType = $exportMimeType;
        }
        return merged;
      },
      name: "@lexical/clipboard/GetClipboardData",
    };

    exports.$exportMimeTypeFromSelection = $exportMimeTypeFromSelection;
    exports.$generateJSONFromSelectedNodes = $generateJSONFromSelectedNodes;
    exports.$generateNodesFromSerializedNodes =
      $generateNodesFromSerializedNodes;
    exports.$getClipboardDataFromSelection = $getClipboardDataFromSelection;
    exports.$getHtmlContent = $getHtmlContent;
    exports.$getLexicalContent = $getLexicalContent;
    exports.$handlePlainTextDrop = $handlePlainTextDrop;
    exports.$handleRichTextDrop = $handleRichTextDrop;
    exports.$insertDataTransferForPlainText = $insertDataTransferForPlainText;
    exports.$insertDataTransferForRichText = $insertDataTransferForRichText;
    exports.$insertGeneratedNodes = $insertGeneratedNodes;
    exports.$writeDragSourceToDataTransfer = $writeDragSourceToDataTransfer;
    exports.ClipboardDOMImportExtension = ClipboardDOMImportExtension;
    exports.ClipboardImportExtension = ClipboardImportExtension;
    exports.DEFAULT_IMPORT_MIME_TYPE = DEFAULT_IMPORT_MIME_TYPE;
    exports.DEFAULT_IMPORT_MIME_TYPE_PRIORITY =
      DEFAULT_IMPORT_MIME_TYPE_PRIORITY;
    exports.GetClipboardDataExtension = GetClipboardDataExtension;
    exports.caretFromPoint = caretFromPoint;
    exports.copyToClipboard = copyToClipboard;
    exports.setLexicalClipboardDataTransfer = setLexicalClipboardDataTransfer;
  },
  null,
);
