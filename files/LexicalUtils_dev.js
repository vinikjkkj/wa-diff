__d(
  "LexicalUtils.dev",
  ["Lexical", "LexicalSelection"],
  function $module_LexicalUtils_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function dedupeSelectionRects(rects) {
      var contains = function contains(a, b) {
        return (
          b.left >= a.left - 1 &&
          b.top >= a.top - 1 &&
          b.right <= a.right + 1 &&
          b.bottom <= a.bottom + 1
        );
      };
      var kept = [];
      var _loop = function _loop(rect) {
          if (rect.width < 0.5 || rect.height < 0.5) {
            return 0;
          }

          if (
            kept.some(function (keptRect) {
              return contains(rect, keptRect);
            })
          ) {
            return 0;
          }

          for (var i = kept.length - 1; i >= 0; i--) {
            if (contains(kept[i], rect)) {
              kept.splice(i, 1);
            }
          }
          kept.push(rect);
        },
        _ret;
      for (var rect of Array.from(rects)) {
        _ret = _loop(rect);
        if (_ret === 0) continue;
      }
      return kept;
    }

    function px(value) {
      return value + "px";
    }

    var mutationObserverConfig = {
      attributes: true,
      characterData: true,
      childList: true,
      subtree: true,
    };
    function prependDOMNode(parent, node) {
      parent.insertBefore(node, parent.firstChild);
    }
    function dedupeHighlightRects(rects) {
      var kept = [];
      var _loop2 = function _loop2(rect) {
          if (rect.width < 0.5 || rect.height < 0.5) {
            return 0;
          }
          if (
            kept.some(function (prev) {
              return (
                Math.abs(prev.left - rect.left) <= 1 &&
                Math.abs(prev.top - rect.top) <= 1 &&
                Math.abs(prev.right - rect.right) <= 1 &&
                Math.abs(prev.bottom - rect.bottom) <= 1
              );
            })
          ) {
            return 0;
          }
          kept.push(rect);
        },
        _ret2;
      for (var rect of rects) {
        _ret2 = _loop2(rect);
        if (_ret2 === 0) continue;
      }
      return kept;
    }

    function mlcPositionNodeOnRange(editor, range, onReposition) {
      var rootDOMNode = null;
      var parentDOMNode = null;
      var observer = null;
      var lastNodes = [];
      var wrapperNode = require("Lexical")
        .getRootOwnerDocument(editor.getRootElement())
        .createElement("div");
      wrapperNode.style.position = "relative";
      function position() {
        if (!(rootDOMNode !== null)) {
          formatDevErrorMessage("Unexpected null rootDOMNode");
        }
        if (!(parentDOMNode !== null)) {
          formatDevErrorMessage("Unexpected null parentDOMNode");
        }
        var _parentDOMNode$getBou = parentDOMNode.getBoundingClientRect(),
          parentLeft = _parentDOMNode$getBou.left,
          parentTop = _parentDOMNode$getBou.top;

        var rects = dedupeHighlightRects(
          require("LexicalSelection").createRectsFromDOMRange(editor, range),
        );

        if (wrapperNode.parentNode !== parentDOMNode) {
          prependDOMNode(parentDOMNode, wrapperNode);
        }
        var hasRepositioned = false;
        for (var i = 0; i < rects.length; i++) {
          var rect = rects[i];

          var rectNode =
            lastNodes[i] ||
            require("Lexical")
              .getRootOwnerDocument(rootDOMNode)
              .createElement("div");
          var rectNodeStyle = rectNode.style;
          if (rectNodeStyle.position !== "absolute") {
            rectNodeStyle.position = "absolute";
            hasRepositioned = true;
          }
          var left = px(rect.left - parentLeft);
          if (rectNodeStyle.left !== left) {
            rectNodeStyle.left = left;
            hasRepositioned = true;
          }
          var top = px(rect.top - parentTop);
          if (rectNodeStyle.top !== top) {
            rectNode.style.top = top;
            hasRepositioned = true;
          }
          var width = px(rect.width);
          if (rectNodeStyle.width !== width) {
            rectNode.style.width = width;
            hasRepositioned = true;
          }
          var height = px(rect.height);
          if (rectNodeStyle.height !== height) {
            rectNode.style.height = height;
            hasRepositioned = true;
          }
          if (rectNode.parentNode !== wrapperNode) {
            wrapperNode.append(rectNode);
            hasRepositioned = true;
          }
          lastNodes[i] = rectNode;
        }
        while (lastNodes.length > rects.length) {
          var node = lastNodes.pop();
          if (node != null) {
            node.remove();
            hasRepositioned = true;
          }
        }
        if (hasRepositioned) {
          onReposition(lastNodes);
        }
      }
      function stop() {
        parentDOMNode = null;
        rootDOMNode = null;
        if (observer !== null) {
          observer.disconnect();
        }
        observer = null;
        wrapperNode.remove();
        for (var node of lastNodes) {
          node.remove();
        }
        lastNodes = [];
      }
      function restart() {
        var currentRootDOMNode = editor.getRootElement();
        if (currentRootDOMNode === null) {
          return stop();
        }
        var currentParentDOMNode = currentRootDOMNode.parentElement;
        if (!require("Lexical").isHTMLElement(currentParentDOMNode)) {
          return stop();
        }
        stop();
        rootDOMNode = currentRootDOMNode;
        parentDOMNode = currentParentDOMNode;
        observer = new MutationObserver(function (mutations) {
          var nextRootDOMNode = editor.getRootElement();
          var nextParentDOMNode =
            nextRootDOMNode && nextRootDOMNode.parentElement;
          if (
            nextRootDOMNode !== rootDOMNode ||
            nextParentDOMNode !== parentDOMNode
          ) {
            return restart();
          }
          for (var mutation of mutations) {
            if (!wrapperNode.contains(mutation.target)) {
              return position();
            }
          }
        });
        observer.observe(currentParentDOMNode, mutationObserverConfig);
        position();
      }

      var removeRootListener = editor.registerRootListener(function () {
        restart();
        return stop;
      });
      return function () {
        removeRootListener();
        stop();
      };
    }

    function $getOrderedSelectionPoints(selection) {
      var points = selection.getStartEndPoints();
      return selection.isBackward() ? [points[1], points[0]] : points;
    }
    function $rangeTargetFromPoint(editor, point, node, dom) {
      if (point.type === "text" || !require("Lexical").$isElementNode(node)) {
        var textDOM =
          (require("Lexical").$isTextNode(node)
            ? require("Lexical").$getDOMTextNode(node, dom, editor)
            : require("Lexical").getDOMTextNode(dom)) || dom;
        return [textDOM, point.offset];
      } else {
        var slot = require("Lexical").$getDOMSlot(node, dom, editor);
        return [slot.element, slot.getFirstChildOffset() + point.offset];
      }
    }
    function $rangeFromPoints(
      editor,
      start,
      startNode,
      startDOM,
      end,
      endNode,
      endDOM,
    ) {
      var editorDocument = editor._window ? editor._window.document : document;
      var range = editorDocument.createRange();
      range.setStart.apply(
        range,
        Array.from($rangeTargetFromPoint(editor, start, startNode, startDOM)),
      );
      range.setEnd.apply(
        range,
        Array.from($rangeTargetFromPoint(editor, end, endNode, endDOM)),
      );
      return range;
    }
    function defaultOnReposition(domNodes) {
      for (var domNode of domNodes) {
        var domNodeStyle = domNode.style;
        if (domNodeStyle.background !== "Highlight") {
          domNodeStyle.background = "Highlight";
        }
        if (domNodeStyle.color !== "HighlightText") {
          domNodeStyle.color = "HighlightText";
        }
        if (domNodeStyle.marginTop !== px(-1.5)) {
          domNodeStyle.marginTop = px(-1.5);
        }
        if (domNodeStyle.paddingTop !== px(4)) {
          domNodeStyle.paddingTop = px(4);
        }
        if (domNodeStyle.paddingBottom !== px(0)) {
          domNodeStyle.paddingBottom = px(0);
        }
      }
    }

    function markSelection(editor, onReposition) {
      if (onReposition === void 0) {
        onReposition = defaultOnReposition;
      }
      var previousAnchorNode = null;
      var previousAnchorNodeDOM = null;
      var previousAnchorOffset = null;
      var previousFocusNode = null;
      var previousFocusNodeDOM = null;
      var previousFocusOffset = null;
      var removeRangeListener = function removeRangeListener() {};
      function compute(editorState) {
        editorState.read(
          function () {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              previousAnchorNode = null;
              previousAnchorOffset = null;
              previousFocusNode = null;
              previousFocusOffset = null;
              removeRangeListener();
              removeRangeListener = function removeRangeListener() {};
              return;
            }
            var _$getOrderedSelection = $getOrderedSelectionPoints(selection),
              start = _$getOrderedSelection[0],
              end = _$getOrderedSelection[1];
            var currentStartNode = start.getNode();
            var currentStartNodeKey = currentStartNode.getKey();
            var currentStartOffset = start.offset;
            var currentEndNode = end.getNode();
            var currentEndNodeKey = currentEndNode.getKey();
            var currentEndOffset = end.offset;
            var currentStartNodeDOM =
              editor.getElementByKey(currentStartNodeKey);
            var currentEndNodeDOM = editor.getElementByKey(currentEndNodeKey);
            var differentStartDOM =
              previousAnchorNode === null ||
              currentStartNodeDOM !== previousAnchorNodeDOM ||
              currentStartOffset !== previousAnchorOffset ||
              currentStartNodeKey !== previousAnchorNode.getKey();
            var differentEndDOM =
              previousFocusNode === null ||
              currentEndNodeDOM !== previousFocusNodeDOM ||
              currentEndOffset !== previousFocusOffset ||
              currentEndNodeKey !== previousFocusNode.getKey();
            if (
              (differentStartDOM || differentEndDOM) &&
              currentStartNodeDOM !== null &&
              currentEndNodeDOM !== null
            ) {
              var range = $rangeFromPoints(
                editor,
                start,
                currentStartNode,
                currentStartNodeDOM,
                end,
                currentEndNode,
                currentEndNodeDOM,
              );
              removeRangeListener();
              removeRangeListener = mlcPositionNodeOnRange(
                editor,
                range,
                onReposition,
              );
            }
            previousAnchorNode = currentStartNode;
            previousAnchorNodeDOM = currentStartNodeDOM;
            previousAnchorOffset = currentStartOffset;
            previousFocusNode = currentEndNode;
            previousFocusNodeDOM = currentEndNodeDOM;
            previousFocusOffset = currentEndOffset;
          },
          {
            editor: editor,
          },
        );
      }
      compute(editor.getEditorState());
      return require("Lexical").mergeRegister(
        editor.registerUpdateListener(function (_ref) {
          var editorState = _ref.editorState;
          return compute(editorState);
        }),
        function () {
          removeRangeListener();
        },
      );
    }

    function selectionAlwaysOnDisplay(editor, onReposition) {
      var removeSelectionMark = null;
      var onSelectionChange = function onSelectionChange() {
        var editorRootElement = editor.getRootElement();

        var targetWindow =
          editorRootElement !== null
            ? editorRootElement.ownerDocument.defaultView
            : null;
        var domSelection =
          targetWindow !== null ? targetWindow.getSelection() : null;

        var domAnchorNode =
          domSelection !== null
            ? require("Lexical").getDOMSelectionPoints(
                domSelection,
                editorRootElement,
              ).anchorNode
            : null;
        var isSelectionInsideEditor =
          domAnchorNode !== null &&
          editorRootElement !== null &&
          editorRootElement.contains(domAnchorNode);
        if (isSelectionInsideEditor) {
          if (removeSelectionMark !== null) {
            removeSelectionMark();
            removeSelectionMark = null;
          }
        } else {
          if (removeSelectionMark === null) {
            removeSelectionMark = markSelection(editor, onReposition);
          }
        }
      };
      return editor.registerRootListener(function (rootElement) {
        if (rootElement) {
          var _document = rootElement.ownerDocument;
          var cleanup = require("Lexical").mergeRegister(
            require("Lexical").registerEventListener(
              _document,
              "selectionchange",
              onSelectionChange,
            ),
            function () {
              if (removeSelectionMark !== null) {
                removeSelectionMark();
              }
            },
          );
          onSelectionChange();
          return cleanup;
        }
      });
    }

    function getScrollParent(element, includeHidden) {
      var ownerDocument = element.ownerDocument;
      var win = ownerDocument.defaultView || window;
      var style = win.getComputedStyle(element);
      var excludeStaticParent = style.position === "absolute";
      var overflowRegex = includeHidden
        ? /(auto|scroll|hidden)/
        : /(auto|scroll)/;
      if (style.position === "fixed") {
        return ownerDocument.body;
      }
      for (
        var parent = element;
        (parent = require("Lexical").getParentElement(parent));
      ) {
        style = win.getComputedStyle(parent);
        if (excludeStaticParent && style.position === "static") {
          continue;
        }
        if (
          overflowRegex.test(style.overflow + style.overflowY + style.overflowX)
        ) {
          return parent;
        }
      }
      return ownerDocument.body;
    }

    function isMimeType(file, acceptableMimeTypes) {
      for (var acceptableType of acceptableMimeTypes) {
        if (file.type.startsWith(acceptableType)) {
          return true;
        }
      }
      return false;
    }

    function mediaFileReader(files, acceptableMimeTypes) {
      var filesIterator =
        files[typeof Symbol === "function" ? Symbol.iterator : "@@iterator"]();
      return new Promise(function (resolve, reject) {
        var processed = [];
        var _handleNextFile = function handleNextFile() {
          var _filesIterator$next = filesIterator.next(),
            done = _filesIterator$next.done,
            file = _filesIterator$next.value;
          if (done) {
            return resolve(processed);
          }
          var fileReader = new FileReader();
          fileReader.addEventListener("error", reject);
          fileReader.addEventListener("load", function () {
            var result = fileReader.result;
            if (typeof result === "string") {
              processed.push({
                file: file,
                result: result,
              });
            }
            _handleNextFile();
          });
          if (isMimeType(file, acceptableMimeTypes)) {
            fileReader.readAsDataURL(file);
          } else {
            _handleNextFile();
          }
        };
        _handleNextFile();
      });
    }

    function $dfs(startNode, endNode) {
      return Array.from($dfsIterator(startNode, endNode));
    }

    function $getAdjacentCaret(caret) {
      return caret ? caret.getAdjacentCaret() : null;
    }

    function $reverseDfs(startNode, endNode) {
      return Array.from($reverseDfsIterator(startNode, endNode));
    }

    function $dfsIterator(startNode, endNode) {
      return $dfsCaretIterator("next", startNode, endNode);
    }

    function $dfsWithSlots(startNode, endNode) {
      return Array.from($dfsWithSlotsIterator(startNode, endNode));
    }

    function* $dfsWithSlotsIterator(startNode, endNode) {
      for (var dfsNode of $dfsCaretIterator("next", startNode, endNode)) {
        yield dfsNode;
        var node = dfsNode.node,
          depth = dfsNode.depth;

        if (require("Lexical").$isSlotHost(node) && !node.is(endNode)) {
          for (var name of require("Lexical").$getSlotNames(node)) {
            var slot = require("Lexical").$getSlot(node, name);
            if (slot !== null) {
              yield* $dfsSubtreeIterator(slot, depth + 1);
            }
          }
        }
      }
    }

    function* $dfsSubtreeIterator(node, depth) {
      yield {
        depth: depth,
        node: node,
      };
      var childDepth = depth + 1;
      if (require("Lexical").$isSlotHost(node)) {
        for (var name of require("Lexical").$getSlotNames(node)) {
          var slot = require("Lexical").$getSlot(node, name);
          if (slot !== null) {
            yield* $dfsSubtreeIterator(slot, childDepth);
          }
        }
      }
      if (require("Lexical").$isElementNode(node)) {
        for (var child of node.getChildren()) {
          yield* $dfsSubtreeIterator(child, childDepth);
        }
      }
    }
    function $getEndCaret(startNode, direction) {
      var rval = require("Lexical").$getAdjacentSiblingOrParentSiblingCaret(
        require("Lexical").$getSiblingCaret(startNode, direction),
      );
      return rval && rval[0];
    }
    function $dfsCaretIterator(direction, startNode, endNode) {
      var root = require("Lexical").$getRoot();
      var start = startNode || root;
      var startCaret = require("Lexical").$isElementNode(start)
        ? require("Lexical").$getChildCaret(start, direction)
        : require("Lexical").$getSiblingCaret(start, direction);
      var startDepth = $getDepth(start);
      var endCaret = endNode
        ? require("Lexical").$getAdjacentChildCaret(
            require("Lexical").$getChildCaretOrSelf(
              require("Lexical").$getSiblingCaret(endNode, direction),
            ),
          ) || $getEndCaret(endNode, direction)
        : $getEndCaret(start, direction);
      var depth = startDepth;
      return require("Lexical").makeStepwiseIterator({
        hasNext: function hasNext(state) {
          return state !== null;
        },
        initial: startCaret,
        map: function map(state) {
          return {
            depth: depth,
            node: state.origin,
          };
        },
        step: function step(state) {
          if (state.isSameNodeCaret(endCaret)) {
            return null;
          }
          if (require("Lexical").$isChildCaret(state)) {
            depth++;
          }
          var rval =
            require("Lexical").$getAdjacentSiblingOrParentSiblingCaret(state);
          if (!rval || rval[0].isSameNodeCaret(endCaret)) {
            return null;
          }
          depth += rval[1];
          return rval[0];
        },
      });
    }

    function $getNextSiblingOrParentSibling(node) {
      var rval = require("Lexical").$getAdjacentSiblingOrParentSiblingCaret(
        require("Lexical").$getSiblingCaret(node, "next"),
      );
      return rval && [rval[0].origin, rval[1]];
    }
    function $getDepth(node) {
      var depth = -1;
      for (
        var innerNode = node;
        innerNode !== null;
        innerNode =
          (_innerNode$getParent = innerNode.getParent()) != null
            ? _innerNode$getParent
            : require("Lexical").$getSlotHost(innerNode)
      ) {
        var _innerNode$getParent;
        depth++;
      }
      return depth;
    }

    function $getNextRightPreorderNode(startingNode) {
      var startCaret = require("Lexical").$getChildCaretOrSelf(
        require("Lexical").$getSiblingCaret(startingNode, "previous"),
      );
      var next = require("Lexical").$getAdjacentSiblingOrParentSiblingCaret(
        startCaret,
        "root",
      );
      return next && next[0].origin;
    }

    function $reverseDfsIterator(startNode, endNode) {
      return $dfsCaretIterator("previous", startNode, endNode);
    }

    function $reverseDfsWithSlots(startNode, endNode) {
      return Array.from($reverseDfsWithSlotsIterator(startNode, endNode));
    }

    function* $reverseDfsWithSlotsIterator(startNode, endNode) {
      var pending = [];
      for (var dfsNode of $dfsCaretIterator("previous", startNode, endNode)) {
        while (
          pending.length > 0 &&
          dfsNode.depth <= pending[pending.length - 1].depth
        ) {
          var host = pending.pop();
          yield* $reverseSlotsOf(host.node, host.depth + 1);
        }
        yield dfsNode;
        var node = dfsNode.node,
          depth = dfsNode.depth;

        if (
          require("Lexical").$isSlotHost(node) &&
          require("Lexical").$getSlotNames(node).length > 0 &&
          !node.is(endNode)
        ) {
          pending.push({
            depth: depth,
            node: node,
          });
        }
      }
      while (pending.length > 0) {
        var _host = pending.pop();
        yield* $reverseSlotsOf(_host.node, _host.depth + 1);
      }
    }

    function* $reverseSlotsOf(host, childDepth) {
      var names = require("Lexical").$getSlotNames(host);
      for (var i = names.length - 1; i >= 0; i--) {
        var slot = require("Lexical").$getSlot(host, names[i]);
        if (slot !== null) {
          yield* $reverseDfsSubtreeIterator(slot, childDepth);
        }
      }
    }

    function* $reverseDfsSubtreeIterator(node, depth) {
      yield {
        depth: depth,
        node: node,
      };
      var childDepth = depth + 1;
      if (require("Lexical").$isElementNode(node)) {
        var children = node.getChildren();
        for (var i = children.length - 1; i >= 0; i--) {
          yield* $reverseDfsSubtreeIterator(children[i], childDepth);
        }
      }
      if (require("Lexical").$isSlotHost(node)) {
        yield* $reverseSlotsOf(node, childDepth);
      }
    }

    function $getNearestNodeOfType(node, klass) {
      var parent = node;
      while (parent != null) {
        if (parent instanceof klass) {
          return parent;
        }
        parent = parent.getParent();
      }
      return null;
    }

    function $getNearestBlockElementAncestorOrThrow(startNode) {
      var blockNode = require("Lexical").$findMatchingParent(
        startNode,
        function (node) {
          return require("Lexical").$isElementNode(node) && !node.isInline();
        },
      );
      if (!require("Lexical").$isElementNode(blockNode)) {
        {
          formatDevErrorMessage(
            "Expected node " +
              startNode.__key +
              " to have closest block element node.",
          );
        }
      }
      return blockNode;
    }

    function registerNestedElementResolver(
      editor,
      targetNode,
      cloneNode,
      handleOverlap,
    ) {
      var $isTargetNode = function $isTargetNode(node) {
        return node instanceof targetNode;
      };
      var $findMatch = function $findMatch(node) {
        var children = node.getChildren();
        for (var i = 0; i < children.length; i++) {
          var child = children[i];
          if ($isTargetNode(child)) {
            return null;
          }
        }
        var parentNode = node;
        var childNode = node;
        while (parentNode !== null) {
          childNode = parentNode;
          parentNode = parentNode.getParent();
          if ($isTargetNode(parentNode)) {
            return {
              child: childNode,
              parent: parentNode,
            };
          }
        }
        return null;
      };
      var $elementNodeTransform = function $elementNodeTransform(node) {
        var match = $findMatch(node);
        if (match !== null) {
          var child = match.child,
            parent = match.parent;

          if (child.is(node)) {
            handleOverlap(parent, node);
            var nextSiblings = child.getNextSiblings();
            var nextSiblingsLength = nextSiblings.length;
            parent.insertAfter(child);
            if (nextSiblingsLength !== 0) {
              var newParent = cloneNode(parent);
              child.insertAfter(newParent);
              for (var i = 0; i < nextSiblingsLength; i++) {
                newParent.append(nextSiblings[i]);
              }
            }
            if (!parent.canBeEmpty() && parent.getChildrenSize() === 0) {
              parent.remove();
            }
          }
        }
      };
      return editor.registerNodeTransform(targetNode, $elementNodeTransform);
    }

    function $restoreEditorState(editor, editorState) {
      var nodeMap = new Map();
      var activeEditorState = editor._pendingEditorState;
      for (var _ref3 of editorState._nodeMap) {
        var key = _ref3[0];
        var node = _ref3[1];
        nodeMap.set(key, require("Lexical").$cloneWithProperties(node));
      }
      if (activeEditorState) {
        activeEditorState._nodeMap = nodeMap;
      }
      require("Lexical").$fullReconcile();
      var selection = editorState._selection;
      require("Lexical").$setSelection(
        selection === null ? null : selection.clone(),
      );
    }

    function $hasContentAfter(caret) {
      if (require("Lexical").$isExtendableTextPointCaret(caret)) {
        return true;
      }
      for (
        var c = require("Lexical").$isTextPointCaret(caret)
          ? caret.getSiblingCaret()
          : caret;
        c !== null;
        c = c.getParentCaret("shadowRoot")
      ) {
        if (c.getNodeAtCaret() !== null) {
          return true;
        }
        var parent = require("Lexical").$isChildCaret(c)
          ? c.origin
          : c.origin.getParent();
        if (require("Lexical").$isBlockContainer(parent)) {
          return false;
        }
      }
      return false;
    }

    function $insertNodeToNearestRoot(node) {
      var selection =
        require("Lexical").$getSelection() ||
        require("Lexical").$getPreviousSelection();
      var initialCaret;
      if (require("Lexical").$isRangeSelection(selection)) {
        initialCaret = require("Lexical").$caretFromPoint(
          selection.focus,
          "next",
        );
      } else {
        if (selection != null) {
          var nodes = selection.getNodes();
          var lastNode = nodes[nodes.length - 1];
          if (lastNode) {
            initialCaret = require("Lexical").$getSiblingCaret(
              lastNode,
              "next",
            );
          }
        }
        initialCaret =
          initialCaret ||
          require("Lexical")
            .$getChildCaret(require("Lexical").$getRoot(), "previous")
            .getFlipped()
            .insert(require("Lexical").$createParagraphNode());
      }

      var insertCaret = require("Lexical").$insertNodeToNearestRootAtCaret(
        node,
        initialCaret,
        $hasContentAfter(initialCaret)
          ? {
              $shouldSplit: function $shouldSplit(_node, edge) {
                return edge !== "last";
              },
            }
          : undefined,
      );
      var adjacent = require("Lexical").$getAdjacentChildCaret(insertCaret);
      var selectionCaret = require("Lexical").$isChildCaret(adjacent)
        ? require("Lexical").$normalizeCaret(adjacent)
        : insertCaret;
      require("Lexical").$setSelectionFromCaretRange(
        require("Lexical").$getCollapsedCaretRange(selectionCaret),
      );
      return node.getLatest();
    }

    function $insertNodeIntoLeaf(node) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        if (selection) {
          selection.insertNodes([node]);
        }
        return;
      }
      var caretRange = require("Lexical").$caretRangeFromSelection(selection);
      var insertCaret = require("Lexical").$getCaretRangeInDirection(
        require("Lexical").$removeTextFromCaretRange(caretRange),
        "next",
      ).anchor;
      if (require("Lexical").$isTextPointCaret(insertCaret)) {
        var nextAnchor = require("Lexical").$splitAtPointCaretNext(insertCaret);
        if (!nextAnchor) {
          return;
        }
        insertCaret = nextAnchor;
      }
      var focus = insertCaret.getFlipped();
      focus.insert(node);
      require("Lexical").$setSelectionFromCaretRange(
        require("Lexical").$getCaretRange(focus, focus),
      );
    }

    function $wrapNodeInElement(node, createElementNode) {
      var elementNode = createElementNode();
      node.replace(elementNode);
      elementNode.append(node);
      return elementNode;
    }

    function objectKlassEquals(object, objectClass) {
      if (object == null) {
        return false;
      }
      var prototype = Object.getPrototypeOf(object);
      if (prototype == null || prototype.constructor == null) {
        return false;
      }
      return prototype.constructor.name === objectClass.name;
    }

    function eventFiles(event) {
      var dataTransfer = null;
      if (objectKlassEquals(event, DragEvent)) {
        dataTransfer = event.dataTransfer;
      } else if (objectKlassEquals(event, ClipboardEvent)) {
        dataTransfer = event.clipboardData;
      }
      if (dataTransfer === null) {
        return [false, [], false];
      }
      var types = dataTransfer.types;
      var hasFiles = types.includes("Files");
      var hasContent =
        types.includes("text/html") || types.includes("text/plain");
      return [hasFiles, Array.from(dataTransfer.files), hasContent];
    }

    function $filter(nodes, filterFn) {
      var result = [];
      for (var i = 0; i < nodes.length; i++) {
        var node = filterFn(nodes[i]);
        if (node !== null) {
          result.push(node);
        }
      }
      return result;
    }

    function $handleIndentAndOutdent(indentOrOutdent) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }
      var alreadyHandled = new Set();
      var nodes = selection.getNodes();
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        var key = node.getKey();
        if (alreadyHandled.has(key)) {
          continue;
        }
        var parentBlock = require("Lexical").$findMatchingParent(
          node,
          function (parentNode) {
            return (
              require("Lexical").$isElementNode(parentNode) &&
              !parentNode.isInline()
            );
          },
        );
        if (parentBlock === null) {
          continue;
        }
        var parentKey = parentBlock.getKey();
        if (parentBlock.canIndent() && !alreadyHandled.has(parentKey)) {
          alreadyHandled.add(parentKey);
          indentOrOutdent(parentBlock);
        }
      }
      return alreadyHandled.size > 0;
    }

    function $insertFirst(parent, node) {
      require("Lexical").$getChildCaret(parent, "next").insert(node);
    }
    var NEEDS_MANUAL_ZOOM =
      require("Lexical").IS_FIREFOX || !require("Lexical").CAN_USE_DOM
        ? false
        : undefined;
    function needsManualZoom() {
      if (NEEDS_MANUAL_ZOOM === undefined) {
        var div = document.createElement("div");
        div.style.position = "absolute";
        div.style.opacity = "0";
        div.style.width = "100px";
        div.style.left = "-1000px";

        document.body.appendChild(div);
        var noZoom = div.getBoundingClientRect();
        div.style.setProperty("zoom", "2");
        NEEDS_MANUAL_ZOOM = div.getBoundingClientRect().width === noZoom.width;

        document.body.removeChild(div);
      }
      return NEEDS_MANUAL_ZOOM;
    }

    function calculateZoomLevel(element, useManualZoom) {
      if (useManualZoom === void 0) {
        useManualZoom = false;
      }
      var zoom = 1;
      if (needsManualZoom() || useManualZoom) {
        var win = (element && element.ownerDocument.defaultView) || window;
        while (element) {
          zoom *= Number(
            win.getComputedStyle(element).getPropertyValue("zoom"),
          );
          element = require("Lexical").getParentElement(element);
        }
      }
      return zoom;
    }

    function $isEditorIsNestedEditor(editor) {
      return editor._parentEditor !== null;
    }

    function $unwrapAndFilterDescendants(root, $predicate) {
      return $unwrapAndFilterDescendantsImpl(root, $predicate, null);
    }
    function $unwrapAndFilterDescendantsImpl(root, $predicate, $onSuccess) {
      var didMutate = false;
      var _loop3 = function _loop3(node) {
        if ($predicate(node)) {
          if ($onSuccess !== null) {
            $onSuccess(node);
          }
          return 1;
        }
        didMutate = true;
        if (require("Lexical").$isElementNode(node)) {
          $unwrapAndFilterDescendantsImpl(
            node,
            $predicate,
            $onSuccess ||
              function (child) {
                return node.insertAfter(child);
              },
          );
        }
        node.remove();
      };
      for (var node of $lastToFirstIterator(root)) {
        if (_loop3(node)) continue;
      }
      return didMutate;
    }

    function $descendantsMatching(children, $predicate) {
      var result = [];
      var stack = Array.from(children).reverse();
      for (var child = stack.pop(); child !== undefined; child = stack.pop()) {
        if ($predicate(child)) {
          result.push(child);
        } else if (require("Lexical").$isElementNode(child)) {
          for (var grandchild of $lastToFirstIterator(child)) {
            stack.push(grandchild);
          }
        }
      }
      return result;
    }

    function $firstToLastIterator(node) {
      return $childIterator(require("Lexical").$getChildCaret(node, "next"));
    }

    function $lastToFirstIterator(node) {
      return $childIterator(
        require("Lexical").$getChildCaret(node, "previous"),
      );
    }
    function $childIterator(startCaret) {
      var seen = new Set();
      return require("Lexical").makeStepwiseIterator({
        hasNext: require("Lexical").$isSiblingCaret,
        initial: startCaret.getAdjacentCaret(),
        map: function map(caret) {
          var origin = caret.origin.getLatest();
          if (seen !== null) {
            var key = origin.getKey();
            if (!!seen.has(key)) {
              formatDevErrorMessage(
                "$childIterator: Cycle detected, node with key " +
                  String(key) +
                  " has already been traversed",
              );
            }
            seen.add(key);
          }
          return origin;
        },
        step: function step(caret) {
          return caret.getAdjacentCaret();
        },
      });
    }

    function $unwrapNode(node) {
      require("Lexical")
        .$rewindSiblingCaret(require("Lexical").$getSiblingCaret(node, "next"))
        .splice(1, node.getChildren());
    }

    function makeStateWrapper(stateConfig) {
      var $get = function $get(node) {
        return require("Lexical").$getState(node, stateConfig);
      };
      var $set = function $set(node, valueOrUpdater) {
        return require("Lexical").$setState(node, stateConfig, valueOrUpdater);
      };
      return {
        $get: $get,
        $set: $set,
        accessors: [$get, $set],
        makeGetterMethod: function makeGetterMethod() {
          return function $getter() {
            return $get(this);
          };
        },
        makeSetterMethod: function makeSetterMethod() {
          return function $setter(valueOrUpdater) {
            return $set(this, valueOrUpdater);
          };
        },
        stateConfig: stateConfig,
      };
    }

    function $onEscapeUp($isContainerNode, event) {
      var selection = require("Lexical").$getSelection();
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        var containerNode = require("Lexical").$findMatchingParent(
          selection.anchor.getNode(),
          $isContainerNode,
        );
        if (containerNode) {
          var parent = containerNode.getParent();
          if (
            parent !== null &&
            parent.getFirstChild() === containerNode &&
            $isAtStartOfNode(selection.anchor, containerNode)
          ) {
            containerNode
              .insertBefore(require("Lexical").$createParagraphNode())
              .selectEnd();
            if (event) {
              event.preventDefault();
            }
            return true;
          }
        }
      }
      return false;
    }

    function $onEscapeDown($isContainerNode, event) {
      var selection = require("Lexical").$getSelection();
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        var containerNode = require("Lexical").$findMatchingParent(
          selection.anchor.getNode(),
          $isContainerNode,
        );
        if (containerNode) {
          var parent = containerNode.getParent();
          if (
            parent !== null &&
            parent.getLastChild() === containerNode &&
            $isAtEndOfNode(selection.anchor, containerNode)
          ) {
            containerNode
              .insertAfter(require("Lexical").$createParagraphNode())
              .selectEnd();
            if (event) {
              event.preventDefault();
            }
            return true;
          }
        }
      }
      return false;
    }

    function $isAtStartOfNode(point, node) {
      return require("LexicalSelection").$isAtEdgeOfElement(
        point,
        node,
        "previous",
      );
    }

    function $isAtEndOfNode(point, node) {
      return require("LexicalSelection").$isAtEdgeOfElement(
        point,
        node,
        "next",
      );
    }

    exports.$findMatchingParent = require("Lexical").$findMatchingParent;
    exports.$getAdjacentSiblingOrParentSiblingCaret =
      require("Lexical").$getAdjacentSiblingOrParentSiblingCaret;
    exports.$insertNodeToNearestRootAtCaret =
      require("Lexical").$insertNodeToNearestRootAtCaret;
    exports.$isBlockFullySelected = require("Lexical").$isBlockFullySelected;
    exports.$splitNode = require("Lexical").$splitNode;
    exports.CAN_USE_BEFORE_INPUT = require("Lexical").CAN_USE_BEFORE_INPUT;
    exports.CAN_USE_DOM = require("Lexical").CAN_USE_DOM;
    exports.IS_ANDROID = require("Lexical").IS_ANDROID;
    exports.IS_ANDROID_CHROME = require("Lexical").IS_ANDROID_CHROME;
    exports.IS_APPLE = require("Lexical").IS_APPLE;
    exports.IS_APPLE_WEBKIT = require("Lexical").IS_APPLE_WEBKIT;
    exports.IS_CHROME = require("Lexical").IS_CHROME;
    exports.IS_FIREFOX = require("Lexical").IS_FIREFOX;
    exports.IS_IOS = require("Lexical").IS_IOS;
    exports.IS_SAFARI = require("Lexical").IS_SAFARI;
    exports.addClassNamesToElement = require("Lexical").addClassNamesToElement;
    exports.isBlockDomNode = require("Lexical").isBlockDomNode;
    exports.isHTMLAnchorElement = require("Lexical").isHTMLAnchorElement;
    exports.isHTMLElement = require("Lexical").isHTMLElement;
    exports.isInlineDomNode = require("Lexical").isInlineDomNode;
    exports.mergeRegister = require("Lexical").mergeRegister;
    exports.removeClassNamesFromElement =
      require("Lexical").removeClassNamesFromElement;
    exports.$descendantsMatching = $descendantsMatching;
    exports.$dfs = $dfs;
    exports.$dfsIterator = $dfsIterator;
    exports.$dfsWithSlots = $dfsWithSlots;
    exports.$dfsWithSlotsIterator = $dfsWithSlotsIterator;
    exports.$filter = $filter;
    exports.$firstToLastIterator = $firstToLastIterator;
    exports.$getAdjacentCaret = $getAdjacentCaret;
    exports.$getDepth = $getDepth;
    exports.$getNearestBlockElementAncestorOrThrow =
      $getNearestBlockElementAncestorOrThrow;
    exports.$getNearestNodeOfType = $getNearestNodeOfType;
    exports.$getNextRightPreorderNode = $getNextRightPreorderNode;
    exports.$getNextSiblingOrParentSibling = $getNextSiblingOrParentSibling;
    exports.$handleIndentAndOutdent = $handleIndentAndOutdent;
    exports.$insertFirst = $insertFirst;
    exports.$insertNodeIntoLeaf = $insertNodeIntoLeaf;
    exports.$insertNodeToNearestRoot = $insertNodeToNearestRoot;
    exports.$isAtEndOfNode = $isAtEndOfNode;
    exports.$isAtStartOfNode = $isAtStartOfNode;
    exports.$isEditorIsNestedEditor = $isEditorIsNestedEditor;
    exports.$lastToFirstIterator = $lastToFirstIterator;
    exports.$onEscapeDown = $onEscapeDown;
    exports.$onEscapeUp = $onEscapeUp;
    exports.$restoreEditorState = $restoreEditorState;
    exports.$reverseDfs = $reverseDfs;
    exports.$reverseDfsIterator = $reverseDfsIterator;
    exports.$reverseDfsWithSlots = $reverseDfsWithSlots;
    exports.$reverseDfsWithSlotsIterator = $reverseDfsWithSlotsIterator;
    exports.$unwrapAndFilterDescendants = $unwrapAndFilterDescendants;
    exports.$unwrapNode = $unwrapNode;
    exports.$wrapNodeInElement = $wrapNodeInElement;
    exports.calculateZoomLevel = calculateZoomLevel;
    exports.dedupeSelectionRects = dedupeSelectionRects;
    exports.eventFiles = eventFiles;
    exports.getScrollParent = getScrollParent;
    exports.isMimeType = isMimeType;
    exports.makeStateWrapper = makeStateWrapper;
    exports.markSelection = markSelection;
    exports.mediaFileReader = mediaFileReader;
    exports.objectKlassEquals = objectKlassEquals;
    exports.positionNodeOnRange = mlcPositionNodeOnRange;
    exports.registerNestedElementResolver = registerNestedElementResolver;
    exports.selectionAlwaysOnDisplay = selectionAlwaysOnDisplay;
  },
  null,
);
