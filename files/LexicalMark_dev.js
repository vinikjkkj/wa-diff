__d(
  "LexicalMark.dev",
  [
    "Lexical",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
  ],
  function $module_LexicalMark_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _excluded = ["isMarkIDShown", "markableNodes"];
    var _require_Lexical;

    var JSON_NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
    function num(v, d) {
      if (typeof v === "number") {
        return Number.isFinite(v) ? v : d;
      }
      if (typeof v !== "string" || !JSON_NUMBER.test(v)) {
        return d;
      }
      var n = Number(v);
      return Number.isFinite(n) ? n : d;
    }
    function numC(v, d, min, max, integer) {
      var n = num(v, d);
      return n >= min && n <= max && (false || Number.isInteger(n)) ? n : d;
    }

    function afterCloneMarkNode(node, prevNode) {
      node.__ids = prevNode.__ids;
    }

    var GENERATED_MARK = function GENERATED_MARK(fields) {
      var MARK_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var MARK_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var MARK_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportMarkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          ids: node.getIDs(),
          direction: node.__dir,
          format: MARK_FORMAT_GETTER[node.__format],
          indent: node.__indent,
          textFormat:
            textFormat !== 0 && shouldSerializeTextStyles
              ? textFormat
              : undefined,
          textStyle:
            textStyle !== "" && shouldSerializeTextStyles
              ? textStyle
              : undefined,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactMarkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var ids = node.getIDs();
        if (ids !== undefined && !(Array.isArray(ids) && ids.length === 0)) {
          json.ids = ids;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = MARK_FORMAT_GETTER[node.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
        }
        var indent = node.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (
          textFormat !== undefined &&
          textFormat !== 0 &&
          shouldSerializeTextStyles
        ) {
          json.textFormat = textFormat;
        }
        if (
          textStyle !== undefined &&
          textStyle !== "" &&
          shouldSerializeTextStyles
        ) {
          json.textStyle = textStyle;
        }
        return json;
      }

      function updateMarkNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in MARK_FORMAT_SETTER
            ? MARK_FORMAT_SETTER[format]
            : MARK_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var ids = json.ids;
        node.__ids = Array.isArray(ids)
          ? Array.from(ids, function (e0) {
              return typeof e0 === "string" ? e0 : "";
            })
          : [];
        return node;
      }
      return {
        exportJSON: exportMarkNode,
        exportCompactJSON: exportCompactMarkNode,
        updateFromJSON: updateMarkNode,
        afterCloneFrom: afterCloneMarkNode,
      };
    };

    var markNodeSchema = (_require_Lexical = require("Lexical")).nodeSchema()({
      ids: _require_Lexical.withAccessors(
        _require_Lexical.arrayValue(_require_Lexical.stringValue()),
        {
          getter: "getIDs",
          setter: {
            field: "__ids",
            method: "setIDs",
          },
        },
      ),
    });
    var NO_IDS$1 = [];
    var _MarkNode = (function (_Lexical$ElementNode) {
      function MarkNode(ids, key) {
        var _this;
        if (ids === void 0) {
          ids = NO_IDS$1;
        }
        _this = _Lexical$ElementNode.call(this, key) || this;
        _this.__ids = ids;
        return _this;
      }
      babelHelpers.inheritsLoose(MarkNode, _Lexical$ElementNode);
      var _proto = MarkNode.prototype;
      _proto.$config = function $config() {
        return this.config("mark", {
          children: "inline",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_MARK,
          inline: true,
          json: markNodeSchema,
        });
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("mark");
        require("Lexical").addClassNamesToElement(element, config.theme.mark);
        if (this.__ids.length > 1) {
          require("Lexical").addClassNamesToElement(
            element,
            config.theme.markOverlap,
          );
        }
        return element;
      };
      _proto.updateDOM = function updateDOM(prevNode, element, config) {
        var prevIDs = prevNode.__ids;
        var nextIDs = this.__ids;
        var prevIDsCount = prevIDs.length;
        var nextIDsCount = nextIDs.length;
        var overlapTheme = config.theme.markOverlap;

        var hadOverlap = prevIDsCount > 1;
        var hasOverlap = nextIDsCount > 1;
        if (hadOverlap !== hasOverlap) {
          if (hasOverlap) {
            require("Lexical").addClassNamesToElement(element, overlapTheme);
          } else {
            require("Lexical").removeClassNamesFromElement(
              element,
              overlapTheme,
            );
          }
        }
        return false;
      };
      _proto.hasID = function hasID(id) {
        return this.getIDs().includes(id);
      };
      _proto.getIDs = function getIDs() {
        return Array.from(this.getLatest().__ids);
      };
      _proto.setIDs = function setIDs(ids) {
        var self = this.getWritable();
        self.__ids = ids;
        return self;
      };
      _proto.addID = function addID(id) {
        var self = this.getWritable();
        return self.__ids.includes(id)
          ? self
          : self.setIDs([].concat(Array.from(self.__ids), [id]));
      };
      _proto.deleteID = function deleteID(id) {
        var self = this.getWritable();
        var idx = self.__ids.indexOf(id);
        if (idx === -1) {
          return self;
        }
        var ids = Array.from(self.__ids);
        ids.splice(idx, 1);
        return self.setIDs(ids);
      };
      _proto.insertNewAfter = function insertNewAfter(
        selection,
        restoreSelection,
      ) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        var markNode = $createMarkNode(this.__ids);
        this.insertAfter(markNode, restoreSelection);
        return markNode;
      };
      _proto.canInsertTextBefore = function canInsertTextBefore() {
        return false;
      };
      _proto.canInsertTextAfter = function canInsertTextAfter() {
        return false;
      };
      _proto.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto.isInline = function isInline() {
        return true;
      };
      _proto.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        if (
          !require("Lexical").$isRangeSelection(selection) ||
          destination === "html"
        ) {
          return false;
        }
        var anchor = selection.anchor;
        var focus = selection.focus;
        var anchorNode = anchor.getNode();
        var focusNode = focus.getNode();
        var isBackward = selection.isBackward();
        var selectionLength = isBackward
          ? anchor.offset - focus.offset
          : focus.offset - anchor.offset;
        return (
          this.isParentOf(anchorNode) &&
          this.isParentOf(focusNode) &&
          this.getTextContent().length === selectionLength
        );
      };
      _proto.excludeFromCopy = function excludeFromCopy(destination) {
        return destination !== "clone";
      };
      return MarkNode;
    })(_require_Lexical.ElementNode);

    function $createMarkNode(ids) {
      if (ids === void 0) {
        ids = NO_IDS$1;
      }
      return require("Lexical").$applyNodeReplacement(new _MarkNode(ids));
    }
    function $isMarkNode(node) {
      return node instanceof _MarkNode;
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var MARK_STATE_KEY = "markIds";

    var MARK_STATE_IDS_ATTRIBUTE = "data-lexical-mark-ids";

    var MARK_STATE_EXTENSION_NAME = "@lexical/mark/MarkState";

    function isValidMarkID(id) {
      return typeof id === "string" && id !== "" && !/\s/.test(id);
    }

    function markIDValue() {
      return Object.assign(
        function (value) {
          return isValidMarkID(value) ? value : "";
        },
        {
          accepts: isValidMarkID,
          defaultValue: "",
          meta: {
            kind: "string",
          },
        },
      );
    }

    function createMarkIDsState(stateKey) {
      return require("Lexical").createState(stateKey, {
        parse: require("Lexical").arraySetValue(markIDValue()),
      });
    }

    function $isInlineDecoratorNode(node) {
      return require("Lexical").$isDecoratorNode(node) && node.isInline();
    }

    var DEFAULT_MARKABLE_NODES = [
      _require_Lexical.TextNode,
      _require_Lexical.LineBreakNode,
      $isInlineDecoratorNode,
    ];
    function isNodeClass(match) {
      return require("Lexical").$isLexicalNode(match.prototype);
    }
    function compileMarkableNodes(matches) {
      var klasses = [];
      var guards = [];
      for (var match of matches) {
        if (isNodeClass(match)) {
          klasses.push(match);
        } else {
          guards.push(match);
        }
      }
      return function (node) {
        return (
          klasses.some(function (klass) {
            return node instanceof klass;
          }) ||
          guards.some(function (guard) {
            return guard(node);
          })
        );
      };
    }
    var defaultIsMarkable;

    function $isMarkableNode(flavor, node) {
      if (!node) {
        return false;
      }
      var isMarkable = flavor.isMarkableByEditor.get(
        require("Lexical").$getEditor(),
      );
      if (isMarkable) {
        return isMarkable(node);
      }
      if (defaultIsMarkable === undefined) {
        defaultIsMarkable = compileMarkableNodes(DEFAULT_MARKABLE_NODES);
      }
      return defaultIsMarkable(node);
    }

    function $getNodeMarkIDs() {
      for (
        var _len = arguments.length, args = new Array(_len), _key = 0;
        _key < _len;
        _key++
      ) {
        args[_key] = arguments[_key];
      }
      var _splitFlavorArgs = splitFlavorArgs(args),
        flavor = _splitFlavorArgs[0],
        node = _splitFlavorArgs[1];
      return $readNodeMarkIDs(flavor, node).slice();
    }

    function $readNodeMarkIDs(flavor, node) {
      return require("Lexical").$getState(node, flavor.state);
    }

    function $getMarkableIDs(flavor, node) {
      return node && $isMarkableNode(flavor, node)
        ? $readNodeMarkIDs(flavor, node)
        : NO_IDS;
    }
    var NO_IDS = [];
    function $addNodeMarkIDs(flavor, node, ids) {
      require("Lexical").$setState(node, flavor.state, function (prev) {
        return ids.every(function (id) {
          return prev.includes(id);
        })
          ? prev
          : [].concat(Array.from(prev), Array.from(ids));
      });
    }
    function $removeNodeMarkIDs(flavor, node, ids) {
      require("Lexical").$setState(node, flavor.state, function (prev) {
        return ids.some(function (id) {
          return prev.includes(id);
        })
          ? prev.filter(function (id) {
              return !ids.includes(id);
            })
          : prev;
      });
    }
    function assertValidMarkID(id) {
      if (!isValidMarkID(id)) {
        formatDevErrorMessage(
          "MarkStateExtension: invalid mark id " +
            JSON.stringify(id) +
            ", ids must be non-empty strings without whitespace",
        );
      }
    }

    function $forEachSlot(node, fn) {
      for (var name of require("Lexical").$getSlotNames(node)) {
        var slot = require("Lexical").$getSlot(node, name);
        if (slot !== null) {
          fn(slot);
        }
      }
    }
    function $markableNodesInSelection(flavor, selection) {
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        return [];
      }

      var nodes = [];
      var seen = new Set();
      for (var node of selection.extract()) {
        if ($isMarkableNode(flavor, node) && !seen.has(node)) {
          seen.add(node);
          nodes.push(node);
        }
        $forEachSlot(node, function (slot) {
          return $collectMarkableNodes(flavor, slot, nodes, seen);
        });
      }
      return nodes;
    }

    function $addMarkID() {
      for (
        var _len2 = arguments.length, args = new Array(_len2), _key2 = 0;
        _key2 < _len2;
        _key2++
      ) {
        args[_key2] = arguments[_key2];
      }
      var _splitFlavorArgs2 = splitFlavorArgs(args),
        flavor = _splitFlavorArgs2[0],
        id = _splitFlavorArgs2[1],
        selection = _splitFlavorArgs2[2];
      assertValidMarkID(id);
      var nodes = $markableNodesInSelection(flavor, selection);
      for (var node of nodes) {
        $addNodeMarkIDs(flavor, node, [id]);
      }
      return nodes;
    }

    function $collectMarkableNodes(flavor, node, out, seen) {
      if ($isMarkableNode(flavor, node) && !seen.has(node)) {
        seen.add(node);
        out.push(node);
      }
      if (require("Lexical").$isElementNode(node)) {
        for (
          var child = node.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          $collectMarkableNodes(flavor, child, out, seen);
        }
      }
      $forEachSlot(node, function (slot) {
        return $collectMarkableNodes(flavor, slot, out, seen);
      });
    }
    function $markableNodesIn(flavor, node) {
      var out = [];
      $collectMarkableNodes(flavor, node, out, new Set());
      return out;
    }

    function $getMarkIDCandidates(flavor, id) {
      var editor = require("Lexical").$getEditor();
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          flavor.name,
        );
      if (!dep || dep.output.disabled.peek()) {
        return null;
      }
      var keys = new Set(dep.output.markIDNodeKeys.peek().get(id));

      for (var key of editor._dirtyLeaves) {
        keys.add(key);
      }
      var nodes = [];
      for (var _key3 of keys) {
        var node = require("Lexical").$getNodeByKey(_key3);
        if (
          node !== null &&
          $isMarkableNode(flavor, node) &&
          node.isAttached()
        ) {
          nodes.push(node);
        }
      }
      return nodes;
    }

    function $removeMarkID() {
      for (
        var _len3 = arguments.length, args = new Array(_len3), _key4 = 0;
        _key4 < _len3;
        _key4++
      ) {
        args[_key4] = arguments[_key4];
      }
      var _splitFlavorArgs3 = splitFlavorArgs(args),
        flavor = _splitFlavorArgs3[0],
        id = _splitFlavorArgs3[1],
        selection = _splitFlavorArgs3[2];
      var nodes = selection
        ? $markableNodesInSelection(flavor, selection)
        : $getMarkIDCandidates(flavor, id) ||
          $markableNodesIn(flavor, require("Lexical").$getRoot());
      for (var node of nodes) {
        $removeNodeMarkIDs(flavor, node, [id]);
      }

      var edit = flavor.editsByEditor.get(require("Lexical").$getEditor());
      if (edit) {
        edit.removed.add(id);
        forgetSoon(edit);
      }
    }
    function $getPointMarkIDs(flavor, point) {
      var node = point.getNode();
      if (point.type === "text") {
        var ids = $readNodeMarkIDs(flavor, node);
        if (
          ids.length === 0 &&
          require("Lexical").$isTextNode(node) &&
          point.offset === node.getTextContentSize()
        ) {
          return $getMarkableIDs(flavor, $getAdjacentLeaf(node));
        }
        return ids;
      }
      if (require("Lexical").$isElementNode(node)) {
        var before = $getMarkableIDs(
          flavor,
          node.getChildAtIndex(point.offset - 1),
        );
        return before.length > 0
          ? before
          : $getMarkableIDs(flavor, node.getChildAtIndex(point.offset));
      }
      return NO_IDS;
    }

    function $getMarkIDsAtSelection() {
      for (
        var _len4 = arguments.length, args = new Array(_len4), _key5 = 0;
        _key5 < _len4;
        _key5++
      ) {
        args[_key5] = arguments[_key5];
      }
      var _splitFlavorArgs4 = splitFlavorArgs(args),
        flavor = _splitFlavorArgs4[0],
        selectionArg = _splitFlavorArgs4[1],
        _splitFlavorArgs4$ = _splitFlavorArgs4[2],
        mode = _splitFlavorArgs4$ === void 0 ? "any" : _splitFlavorArgs4$;

      var selection =
        selectionArg === undefined
          ? require("Lexical").$getSelection()
          : selectionArg;
      if (!selection) {
        return [];
      }
      if (
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        return $getPointMarkIDs(flavor, selection.anchor).slice();
      }
      var leaves = selection.getNodes().filter(function (node) {
        return $isMarkableNode(flavor, node);
      });
      if (require("Lexical").$isRangeSelection(selection)) {
        var _ref = selection.isBackward()
            ? [selection.focus, selection.anchor]
            : [selection.anchor, selection.focus],
          start = _ref[0],
          end = _ref[1];
        leaves = leaves.filter(function (node) {
          if (!require("Lexical").$isTextNode(node)) {
            return true;
          }
          var key = node.getKey();
          var from =
            start.type === "text" && start.key === key ? start.offset : 0;
          var to =
            end.type === "text" && end.key === key
              ? end.offset
              : node.getTextContentSize();
          return to > from;
        });
      }
      if (leaves.length === 0) {
        return [];
      }
      var idSets = leaves.map(function (node) {
        return $readNodeMarkIDs(flavor, node);
      });

      return mode === "any"
        ? Array.from(new Set(idSets.flat())).sort()
        : idSets[0].filter(function (id) {
            return idSets.every(function (ids) {
              return ids.includes(id);
            });
          });
    }

    function $migrateMarkNodesToMarkState() {
      for (
        var _len5 = arguments.length, args = new Array(_len5), _key6 = 0;
        _key6 < _len5;
        _key6++
      ) {
        args[_key6] = arguments[_key6];
      }
      var _splitFlavorArgs5 = splitFlavorArgs(args),
        flavor = _splitFlavorArgs5[0],
        nodeArg = _splitFlavorArgs5[1];
      var node =
        nodeArg === undefined ? require("Lexical").$getRoot() : nodeArg;
      var count = 0;
      var _$visit = function $visit(current, inherited) {
        if ($isMarkNode(current)) {
          var ownIDs = current.getIDs();
          ownIDs.forEach(assertValidMarkID);
          var ids = Array.from(
            new Set([].concat(Array.from(inherited), Array.from(ownIDs))),
          );
          for (var child of current.getChildren()) {
            _$visit(child, ids);
          }

          for (var _child of current.getChildren()) {
            current.insertBefore(_child);
          }
          current.remove();
          count++;
        } else {
          if ($isMarkableNode(flavor, current) && inherited.length > 0) {
            $addNodeMarkIDs(flavor, current, inherited);
          }
          if (require("Lexical").$isElementNode(current)) {
            for (var _child2 of current.getChildren()) {
              _$visit(_child2, inherited);
            }
          }
          $forEachSlot(current, function (slot) {
            return _$visit(slot, inherited);
          });
        }
      };
      _$visit(node, []);
      return count;
    }

    function isEveryMarkIDShown(_id) {
      return true;
    }

    function filterShownMarkIDs(ids, isMarkIDShown) {
      return isMarkIDShown === isEveryMarkIDShown
        ? ids
        : ids.filter(function (id) {
            return isMarkIDShown(id);
          });
    }
    function $decorateMarkIDs(flavor, node, dom, editor) {
      var ids = $readNodeMarkIDs(flavor, node);
      if (ids.length > 0) {
        var dep =
          require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
            editor,
            flavor.name,
          );
        if (dep) {
          ids = filterShownMarkIDs(ids, dep.output.isMarkIDShown.peek());
        }
      }
      var _flavor$classNames = flavor.classNames(editor),
        mark = _flavor$classNames.mark,
        overlap = _flavor$classNames.overlap;
      if (ids.length > 0) {
        dom.setAttribute(flavor.attribute, ids.join(" "));
      } else {
        dom.removeAttribute(flavor.attribute);
      }
      var add = [].concat(
        Array.from(classTokens(ids.length > 0 ? mark : undefined)),
        Array.from(classTokens(ids.length > 1 ? overlap : undefined)),
      );
      var remove = []
        .concat(
          Array.from(classTokens(ids.length > 0 ? undefined : mark)),
          Array.from(classTokens(ids.length > 1 ? undefined : overlap)),
        )
        .filter(function (token) {
          return !add.includes(token) && dom.classList.contains(token);
        });
      require("Lexical").addClassNamesToElement.apply(
        require("Lexical"),
        [dom].concat(Array.from(add)),
      );
      if (remove.length > 0) {
        var kept = $classTokensOfOtherFlavors(flavor, node, editor);
        require("Lexical").removeClassNamesFromElement.apply(
          require("Lexical"),
          [dom].concat(
            Array.from(
              remove.filter(function (token) {
                return !kept.has(token);
              }),
            ),
          ),
        );
      }
    }
    function classTokens(classNames) {
      return classNames ? classNames.split(/\s+/).filter(Boolean) : [];
    }

    function $classTokensOfOtherFlavors(flavor, node, editor) {
      var kept = new Set();
      var base =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          MARK_BASE_EXTENSION_NAME,
        );
      if (!base) {
        return kept;
      }
      for (var extension of base.output.flavors.values()) {
        var other = extension.__markFlavor;
        var dep =
          other !== flavor
            ? require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
                editor,
                other.name,
              )
            : undefined;
        if (
          dep &&
          !dep.output.disabled.peek() &&
          $isMarkableNode(other, node)
        ) {
          var shown = filterShownMarkIDs(
            $readNodeMarkIDs(other, node),
            dep.output.isMarkIDShown.peek(),
          );
          var _other$classNames = other.classNames(editor),
            mark = _other$classNames.mark,
            overlap = _other$classNames.overlap;
          for (var token of [].concat(
            Array.from(classTokens(shown.length > 0 ? mark : undefined)),
            Array.from(classTokens(shown.length > 1 ? overlap : undefined)),
          )) {
            kept.add(token);
          }
        }
      }
      return kept;
    }

    function createMarkIDsImportRule(flavor) {
      return require("LexicalHtml").defineImportRule({
        $import: function $import(_ctx, el, $next) {
          var nodes = $next();
          var ids = (el.getAttribute(flavor.attribute) || "")
            .split(/\s+/)
            .filter(isValidMarkID);
          if (ids.length > 0) {
            var leaves = [];
            var seen = new Set();
            for (var node of nodes) {
              $collectMarkableNodes(flavor, node, leaves, seen);
            }
            for (var leaf of leaves) {
              $addNodeMarkIDs(flavor, leaf, ids);
            }
          }
          return nodes;
        },
        match: require("LexicalHtml").sel.any().attr(flavor.attribute, true),
        name: flavor.name + "/ids",
      });
    }

    var FULL_RECONCILE = 2;

    function forgetEdits(edit) {
      edit.replaced = null;
      edit.removed.clear();
    }

    function forgetSoon(edit) {
      Promise.resolve().then(function () {
        return forgetEdits(edit);
      });
    }

    function registerMarkState(flavor, editor, init, splits) {
      var _require_Lexical;
      var output = init.markIDNodeKeys;
      var idsByKey = new Map();
      var keysById = new Map();
      var changed = false;
      var replacedState = false;
      var compositionBase = null;

      var compositionTainted = false;

      var compositionReplaced = null;
      var edit = {
        removed: new Set(),
        replaced: null,
      };
      flavor.editsByEditor.set(editor, edit);
      var setKey = function setKey(key, ids) {
        var prev = idsByKey.get(key) || NO_IDS;
        if (flavor.state.isEqual(prev, ids)) {
          return;
        }
        changed = true;
        for (var id of prev) {
          var keys = keysById.get(id);
          if (keys && !ids.includes(id)) {
            keys["delete"](key);
            if (keys.size === 0) {
              keysById["delete"](id);
            }
          }
        }
        for (var _id2 of ids) {
          var _keys = keysById.get(_id2);
          if (!_keys) {
            _keys = new Set();
            keysById.set(_id2, _keys);
          }
          _keys.add(key);
        }
        if (ids.length > 0) {
          idsByKey.set(key, ids);
        } else {
          idsByKey["delete"](key);
        }
      };
      var $visit = function $visit(key) {
        var node = require("Lexical").$getNodeByKey(key);
        setKey(key, $getMarkableIDs(flavor, node));
      };
      var $rescan = function $rescan() {
        var seen = new Set();
        for (var leaf of $markableNodesIn(
          flavor,
          require("Lexical").$getRoot(),
        )) {
          seen.add(leaf.getKey());
          setKey(leaf.getKey(), $readNodeMarkIDs(flavor, leaf));
        }
        for (var key of Array.from(idsByKey.keys())) {
          if (!seen.has(key)) {
            setKey(key, NO_IDS);
          }
        }
      };

      var rescanChanged = function rescanChanged(prevState, nextState) {
        var prevNodes = prevState._nodeMap;
        var nextNodes = nextState._nodeMap;
        nextState.read(
          function () {
            for (var _ref3 of nextNodes) {
              var key = _ref3[0];
              var node = _ref3[1];
              if (prevNodes.get(key) !== node) {
                setKey(
                  key,
                  $isMarkableNode(flavor, node) && node.isAttached()
                    ? $readNodeMarkIDs(flavor, node)
                    : NO_IDS,
                );
              }
            }
          },
          {
            editor: editor,
          },
        );
        for (var key of Array.from(idsByKey.keys())) {
          if (!nextNodes.has(key)) {
            setKey(key, NO_IDS);
          }
        }
      };
      var publish = function publish(tags) {
        if (changed) {
          changed = false;
          var next = new Map();
          for (var _ref5 of keysById) {
            var id = _ref5[0];
            var keys = _ref5[1];
            next.set(id, Array.from(keys));
          }
          output.value = next;
          reportMarkIDs(init, tags);
        }
      };

      var disposed = false;
      var $recordReplaced = function $recordReplaced() {
        edit.replaced = $getReplacedRange(require("Lexical").$getSelection());
        forgetSoon(edit);
        return false;
      };
      editor.getEditorState().read($rescan, {
        editor: editor,
      });
      publish(new Set());

      reportMarkIDs(init, new Set());
      return (_require_Lexical = require("Lexical")).mergeRegister(
        editor.registerUpdateListener(function (_ref6) {
          var editorState = _ref6.editorState,
            prevEditorState = _ref6.prevEditorState,
            dirtyElements = _ref6.dirtyElements,
            dirtyLeaves = _ref6.dirtyLeaves,
            tags = _ref6.tags;
          if (disposed) {
            return;
          }
          forgetEdits(edit);
          splits.clear();
          if (compositionBase !== null) {
            if (!editor.isComposing()) {
              compositionBase = null;
              compositionTainted = false;
              compositionReplaced = null;
            } else if (tags.has(require("Lexical").COMPOSITION_START_TAG)) {
              compositionReplaced = $getCompositionReplacedRange(
                editor,
                compositionBase,
                editorState,
              );
            } else if (
              !compositionTainted &&
              tags.has(require("Lexical").COLLABORATION_TAG)
            ) {
              compositionTainted = editorState.read(
                function () {
                  var key = editor._compositionKey;
                  var node =
                    key !== null ? require("Lexical").$getNodeByKey(key) : null;
                  var composing = node !== null ? $getBlock(node) : null;
                  return (
                    composing === null || dirtyElements.has(composing.getKey())
                  );
                },
                {
                  editor: editor,
                },
              );
            }
          }
          if (
            replacedState ||
            tags.has(require("Lexical").HISTORIC_TAG) ||
            (dirtyLeaves.size === 0 &&
              dirtyElements.size === 1 &&
              dirtyElements.has("root"))
          ) {
            replacedState = false;
            rescanChanged(prevEditorState, editorState);
            publish(tags);
            return;
          }
          if (dirtyLeaves.size === 0 && dirtyElements.size === 0) {
            return;
          }

          var removed = [];
          editorState.read(
            function () {
              for (var key of dirtyLeaves) {
                $visit(key);
                if (require("Lexical").$getNodeByKey(key) === null) {
                  removed.push(key);
                }
              }
              for (var _key7 of dirtyElements.keys()) {
                var node = require("Lexical").$getNodeByKey(_key7);
                if (node === null) {
                  removed.push(_key7);
                } else if ($isMarkableNode(flavor, node)) {
                  setKey(_key7, $readNodeMarkIDs(flavor, node));
                }
              }
            },
            {
              editor: editor,
            },
          );
          if (removed.length > 0) {
            var gone = [];
            prevEditorState.read(
              function () {
                for (var key of removed) {
                  var node = require("Lexical").$getNodeByKey(key);
                  if (node !== null) {
                    for (var leaf of $markableNodesIn(flavor, node)) {
                      gone.push(leaf.getKey());
                    }
                  }
                }
              },
              {
                editor: editor,
              },
            );
            editorState.read(
              function () {
                for (var key of gone) {
                  if (require("Lexical").$getNodeByKey(key) === null) {
                    setKey(key, NO_IDS);
                  }
                }
              },
              {
                editor: editor,
              },
            );
          }
          publish(tags);
        }),
        editor.registerNodeTransform(_require_Lexical.RootNode, function () {
          if (disposed) {
            return;
          }

          if (editor._dirtyType === FULL_RECONCILE) {
            replacedState = true;
            return;
          }
          if (
            editor.isComposing() ||
            require("Lexical").$hasUpdateTag(
              require("Lexical").COLLABORATION_TAG,
            ) ||
            require("Lexical").$hasUpdateTag(require("Lexical").HISTORIC_TAG)
          ) {
            return;
          }
          if (compositionBase !== null) {
            if (!compositionTainted) {
              $applyInsertedTextMarkIDs(
                flavor,
                editor,
                compositionBase,
                compositionReplaced !== null
                  ? compositionReplaced
                  : compositionBase.read(
                      function () {
                        return $getReplacedRange(
                          require("Lexical").$getSelection(),
                        );
                      },
                      {
                        editor: editor,
                      },
                    ),
                edit.removed,
                splits,
                compositionReplaced !== null,
              );
            }
            return;
          }
          $applyInsertedTextMarkIDs(
            flavor,
            editor,
            editor.getEditorState(),
            edit.replaced,
            edit.removed,
            splits,
          );
        }),
        editor.registerCommand(
          _require_Lexical.COMPOSITION_START_COMMAND,
          function () {
            compositionBase = editor.getEditorState();
            compositionTainted = false;
            compositionReplaced = null;
            return false;
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),

        editor.registerCommand(
          _require_Lexical.CONTROLLED_TEXT_INSERTION_COMMAND,
          $recordReplaced,
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        editor.registerCommand(
          _require_Lexical.PASTE_COMMAND,
          $recordReplaced,
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        function () {
          disposed = true;
          compositionBase = null;
          compositionReplaced = null;
          forgetEdits(edit);
          if (flavor.editsByEditor.get(editor) === edit) {
            flavor.editsByEditor["delete"](editor);
          }

          output.value = new Map();
        },
      );
    }

    function $getBlock(node) {
      var current = node;
      while (current !== null) {
        if (require("Lexical").$isElementNode(current) && !current.isInline()) {
          return current;
        }
        current = current.getParent();
      }
      return null;
    }

    function $getAdjacentLeaf(node, direction) {
      var current = node;
      for (;;) {
        var sibling = current.getNextSibling();
        if (sibling === null) {
          var parent = current.getParent();
          if (require("Lexical").$isElementNode(parent) && parent.isInline()) {
            current = parent;
            continue;
          }
          return null;
        }
        var leaf = sibling;
        while (require("Lexical").$isElementNode(leaf) && leaf.isInline()) {
          var child = leaf.getFirstChild();
          if (child === null) {
            break;
          }
          leaf = child;
        }
        return leaf;
      }
    }

    var CHAR = 0;

    var LEAF = 1;

    var BREAK = 2;

    var OPAQUE = 3;

    function toPointLike(point) {
      return {
        key: point.key,
        offset: point.offset,
        type: point.type,
      };
    }

    function $getReplacedRange(selection) {
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        selection.isCollapsed()
      ) {
        return null;
      }
      var _ref7 = selection.isBackward()
          ? [selection.focus, selection.anchor]
          : [selection.anchor, selection.focus],
        start = _ref7[0],
        end = _ref7[1];
      return [toPointLike(start), toPointLike(end)];
    }

    var COMPOSITION_PLACEHOLDERS = ["", "\u200b", "\u00a0"];

    var NON_TEXT_UNIT = "\ufffc";

    function $childrenText(block) {
      var text = "";
      for (var child of block.getChildren()) {
        if (require("Lexical").$isElementNode(child)) {
          text += child.isInline()
            ? $childrenText(child)
            : child.getTextContent();
        } else {
          text += require("Lexical").$isTextNode(child)
            ? child.getTextContent()
            : NON_TEXT_UNIT;
        }
      }
      return text;
    }

    function $unitSize(node) {
      return require("Lexical").$isTextNode(node)
        ? node.getTextContentSize()
        : 1;
    }

    function $offsetInBlock(block, point) {
      var offset = 0;
      var _$walk = function $walk(element) {
        if (point.type === "element" && point.key === element.getKey()) {
          var children = element.getChildren();
          for (var i = 0; i < point.offset && i < children.length; i++) {
            if (!_$add(children[i])) {
              return false;
            }
          }
          return true;
        }
        for (
          var child = element.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          if (
            require("Lexical").$isTextNode(child) &&
            child.getKey() === point.key
          ) {
            offset += point.offset;
            return true;
          }
          if (require("Lexical").$isElementNode(child)) {
            if (!child.isInline()) {
              offset = -1;
              return true;
            }
            if (_$walk(child)) {
              return true;
            }
          } else {
            offset += $unitSize(child);
          }
        }
        return false;
      };
      var _$add = function $add(node) {
        if (require("Lexical").$isElementNode(node)) {
          if (!node.isInline()) {
            return false;
          }
          for (var child of node.getChildren()) {
            if (!_$add(child)) {
              return false;
            }
          }
          return true;
        }
        offset += $unitSize(node);
        return true;
      };
      return _$walk(block) ? offset : -1;
    }

    function $getCompositionReplacedRange(editor, base, started) {
      var before = base.read(
        function () {
          var range = $getReplacedRange(require("Lexical").$getSelection());
          if (range === null) {
            return null;
          }
          var startNode = require("Lexical").$getNodeByKey(range[0].key);
          var endNode = require("Lexical").$getNodeByKey(range[1].key);
          var block = startNode !== null ? $getBlock(startNode) : null;
          if (
            block === null ||
            endNode === null ||
            !block.is($getBlock(endNode))
          ) {
            return null;
          }
          var start = $offsetInBlock(block, range[0]);
          var end = $offsetInBlock(block, range[1]);
          return start < 0 || end < start
            ? null
            : {
                block: block.getKey(),
                end: end,
                range: range,
                start: start,
                text: $childrenText(block),
              };
        },
        {
          editor: editor,
        },
      );
      if (before === null) {
        return null;
      }
      return started.read(
        function () {
          var selection = require("Lexical").$getSelection();
          var block = require("Lexical").$getNodeByKey(before.block);
          if (
            !require("Lexical").$isRangeSelection(selection) ||
            !require("Lexical").$isElementNode(block) ||
            !block.isAttached()
          ) {
            return null;
          }
          var anchor = $offsetInBlock(block, toPointLike(selection.anchor));
          var focus = $offsetInBlock(block, toPointLike(selection.focus));
          var text = $childrenText(block);
          var head = before.text.slice(0, before.start);
          var tail = before.text.slice(before.end);
          var selected = before.text.slice(before.start, before.end);
          for (var placeholder of COMPOSITION_PLACEHOLDERS) {
            if (placeholder !== "" && placeholder === selected) {
              continue;
            }
            var end = before.start + placeholder.length;
            if (
              text === head + placeholder + tail &&
              Math.max(anchor, focus) === end &&
              (Math.min(anchor, focus) === end ||
                Math.min(anchor, focus) === before.start)
            ) {
              return before.range;
            }
          }
          return null;
        },
        {
          editor: editor,
        },
      );
    }
    function $collectSegments(flavor, windows, points, $isUnchangedBlock) {
      var out = {
        codes: new Map(),
        length: 0,
        points: points.map(function () {
          return -1;
        }),
        segs: [],
        text: "",
      };
      var texts = [];

      var windowStart = 0;
      var afterNested = false;
      var add = function add(node, kind, code, text, ids) {
        if (afterNested) {
          afterNested = false;
          if (kind !== BREAK) {
            separate(node);
          }
        }
        out.segs.push({
          code: code,
          ids: ids,
          kind: kind,
          node: node,
          text: text,
        });
        if (kind !== CHAR) {
          out.codes.set(out.length, code);
          text = "\uffff";
        }
        texts.push(text);
        out.length += text.length;
      };

      var separate = function separate(node) {
        var last = out.segs.length > windowStart ? out.segs.at(-1) : undefined;
        if (last !== undefined && last.kind !== BREAK) {
          add(node, BREAK, "\u0000", "", NO_IDS);
        }
      };
      var locateElementPoints = function locateElementPoints(key, index) {
        points.forEach(function (point, i) {
          if (
            point.type === "element" &&
            point.key === key &&
            point.offset === index
          ) {
            out.points[i] = out.length;
          }
        });
      };
      var $visitChildren = function $visitChildren(element, from, to) {
        var key = element.getKey();

        var index = points.some(function (point) {
          return point.type === "element" && point.key === key;
        })
          ? from !== null
            ? from.getIndexWithinParent()
            : 0
          : -1;
        for (
          var child = from !== null ? from : element.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          if (index >= 0) {
            locateElementPoints(key, index++);
          }
          $visitNode(child);
          if (to !== null && child.is(to)) {
            break;
          }
        }
        if (index >= 0) {
          locateElementPoints(key, index);
        }
      };
      var $visitNode = function $visitNode(node) {
        var key = node.getKey();
        if (
          require("Lexical").$isTextNode(node) &&
          $isMarkableNode(flavor, node)
        ) {
          var text = node.getTextContent();
          points.forEach(function (point, i) {
            if (
              point.type === "text" &&
              point.key === key &&
              point.offset <= text.length
            ) {
              out.points[i] = out.length + point.offset;
            }
          });
          add(node, CHAR, "", text, $readNodeMarkIDs(flavor, node));
        } else if ($isMarkableNode(flavor, node)) {
          add(node, LEAF, "\u0002" + key, "", $readNodeMarkIDs(flavor, node));
        } else if (require("Lexical").$isElementNode(node) && node.isInline()) {
          $visitChildren(node, null, null);
        } else if (
          require("Lexical").$isElementNode(node) &&
          !$isUnchangedBlock(node)
        ) {
          separate(node);
          $visitChildren(node, null, null);
          afterNested = true;
        } else {
          add(node, OPAQUE, "\u0001" + key, "", NO_IDS);
        }
      };
      windows.forEach(
        function (
          _ref8,

          i,
        ) {
          var block = _ref8.block,
            from = _ref8.from,
            to = _ref8.to;
          afterNested = false;
          if (i > 0) {
            add(block, BREAK, "\u0000", "", NO_IDS);
          }
          windowStart = out.segs.length;
          $visitChildren(block, from, to);
        },
      );
      out.text = texts.join("");
      return out;
    }
    function isHighSurrogate(code) {
      return code >= 0xd800 && code <= 0xdbff;
    }
    function isLowSurrogate(code) {
      return code >= 0xdc00 && code <= 0xdfff;
    }

    function sameEnd(a, b, limit, fromEnd) {
      var at = function at(side, k) {
        return fromEnd ? side.length - 1 - k : k;
      };
      var k = 0;
      for (; k < limit; k++) {
        var code = a.text.charCodeAt(at(a, k));
        if (
          code !== b.text.charCodeAt(at(b, k)) ||
          (code === 0xffff && a.codes.get(at(a, k)) !== b.codes.get(at(b, k)))
        ) {
          break;
        }
      }
      var last = k > 0 ? a.text.charCodeAt(at(a, k - 1)) : 0;
      return (fromEnd ? isLowSurrogate(last) : isHighSurrogate(last))
        ? k - 1
        : k;
    }

    function segmentEnds(side) {
      var position = 0;
      return side.segs.map(function (seg) {
        return (position += seg.kind === CHAR ? seg.text.length : 1);
      });
    }

    function flattenSide(side, other, prefix, suffix) {
      var out = {
        codes: [],
        ids: [],
        kinds: [],
        nodes: [],
        offsets: [],
        points: side.points.map(function () {
          return -1;
        }),
      };
      var suffixStart = side.length - suffix;

      var cutSet = new Set();
      segmentEnds(side).forEach(function (end) {
        return cutSet.add(end);
      });
      for (var end of segmentEnds(other)) {
        if (end < prefix) {
          cutSet.add(end);
        } else if (end > other.length - suffix) {
          cutSet.add(end - other.length + side.length);
        }
      }
      cutSet.add(prefix);
      cutSet.add(suffixStart);
      var cuts = Array.from(cutSet).sort(function (x, y) {
        return x - y;
      });
      var cut = 0;
      var starts = [];
      var push = function push(code, kind, node, offset, ids, start) {
        out.codes.push(code);
        out.kinds.push(kind);
        out.nodes.push(node);
        out.offsets.push(offset);
        out.ids.push(ids);
        starts.push(start);
      };
      var position = 0;
      for (var _ref0 of side.segs) {
        var code = _ref0.code;
        var ids = _ref0.ids;
        var kind = _ref0.kind;
        var node = _ref0.node;
        var text = _ref0.text;
        if (kind !== CHAR) {
          push(code, kind, node, 0, ids, position++);
          continue;
        }
        for (var offset = 0; offset < text.length; ) {
          var at = position + offset;
          if (at < prefix || at >= suffixStart) {
            while (cuts[cut] <= at) {
              cut++;
            }
            var _end = Math.min(cuts[cut], position + text.length);
            push(
              at < prefix ? "\u0003" + at : "\u0004" + (side.length - at),
              CHAR,
              node,
              offset,
              ids,
              at,
            );
            offset = _end - position;
          } else {
            var size =
              isHighSurrogate(text.charCodeAt(offset)) &&
              isLowSurrogate(text.charCodeAt(offset + 1))
                ? 2
                : 1;
            push(
              text.slice(offset, offset + size),
              CHAR,
              node,
              offset,
              ids,
              at,
            );
            offset += size;
          }
        }
        position += text.length;
      }
      side.points.forEach(function (point, i) {
        if (point >= 0) {
          var index = 0;
          while (index < starts.length && starts[index] < point) {
            index++;
          }
          out.points[i] = index;
        }
      });
      return out;
    }

    function intersect(a, b) {
      return a.length === 0 || b.length === 0
        ? NO_IDS
        : a.filter(function (id) {
            return b.includes(id);
          });
    }

    function without(a, removed) {
      return removed.size === 0 ||
        !a.some(function (id) {
          return removed.has(id);
        })
        ? a
        : a.filter(function (id) {
            return !removed.has(id);
          });
    }

    function union(a, b) {
      if (b.length === 0) {
        return a;
      }
      if (a.length === 0) {
        return b;
      }
      return Array.from(
        new Set([].concat(Array.from(a), Array.from(b))),
      ).sort();
    }

    var MATCH_BUDGET = 250000;

    function matchUnits(a, a0, a1, b, b0, b1) {
      var n = a1 - a0;
      var m = b1 - b0;
      if (n === 0 || m === 0) {
        return [];
      }
      if (n * m > MATCH_BUDGET) {
        return null;
      }
      var width = m + 1;

      var lengths = new Uint32Array((n + 1) * width);
      for (var i = n - 1; i >= 0; i--) {
        for (var j = m - 1; j >= 0; j--) {
          lengths[i * width + j] =
            a[a0 + i] === b[b0 + j]
              ? lengths[(i + 1) * width + j + 1] + 1
              : Math.max(
                  lengths[(i + 1) * width + j],
                  lengths[i * width + j + 1],
                );
        }
      }
      var pairs = [];
      for (var _i = 0, _j = 0; _i < n && _j < m; ) {
        if (a[a0 + _i] === b[b0 + _j]) {
          pairs.push([a0 + _i, b0 + _j]);
          _i++;
          _j++;
        } else if (
          lengths[(_i + 1) * width + _j] >= lengths[_i * width + _j + 1]
        ) {
          _i++;
        } else {
          _j++;
        }
      }
      return pairs;
    }

    function $hasMarkIDsState(flavor, node) {
      var state = node.getLatest().__state;
      return (
        state !== undefined &&
        (state.knownState.has(flavor.state) ||
          (state.unknownState !== undefined &&
            flavor.stateKey in state.unknownState))
      );
    }

    function $splitsIntoOwnClass(node) {
      return (
        node.getMode() === "normal" &&
        (node.isSimpleText() ||
          require("Lexical").$createTextNode("").constructor ===
            node.constructor)
      );
    }

    function $setUnitIDs(flavor, flat, ids, start, end, splits) {
      var state = flavor.state;
      var node = flat.nodes[start];
      if (!require("Lexical").$isTextNode(node)) {
        require("Lexical").$setState(node, state, ids[start]);
        return;
      }
      var offsets = [];
      for (var _i2 = start + 1; _i2 < end; _i2++) {
        if (!state.isEqual(ids[_i2], ids[_i2 - 1])) {
          offsets.push(flat.offsets[_i2]);
        }
      }
      if (offsets.length > 0 && !$splitsIntoOwnClass(node)) {
        var all = NO_IDS;
        for (var _i3 = start; _i3 < end; _i3++) {
          all = union(all, ids[_i3]);
        }
        if (!state.isEqual($readNodeMarkIDs(flavor, node), all)) {
          require("Lexical").$setState(node, state, all);
        }
        return;
      }
      var parts =
        offsets.length > 0
          ? node.splitText.apply(node, Array.from(offsets))
          : [node];

      for (var p = 1; p < parts.length; p++) {
        splits.set(parts[p].getKey(), {
          flavor: flavor,
          origin: node.getKey(),
        });
      }
      var i = start;
      for (var part of parts) {
        if (!state.isEqual($readNodeMarkIDs(flavor, part), ids[i])) {
          require("Lexical").$setState(part, state, ids[i]);
        }

        do {
          i++;
        } while (i < end && state.isEqual(ids[i], ids[i - 1]));
      }
    }

    function getInsertedRange(prevText, text, caret) {
      var end = -1;
      var maxStart = Math.min(prevText.length, text.length);
      if (caret >= 0 && prevText.endsWith(text.slice(caret))) {
        end = caret;
        maxStart = Math.min(caret, prevText.length - (text.length - caret));
      }
      var start = 0;
      while (
        start < maxStart &&
        prevText.charCodeAt(start) === text.charCodeAt(start)
      ) {
        start++;
      }
      if (start > 0 && isHighSurrogate(text.charCodeAt(start - 1))) {
        start--;
      }
      if (end < 0) {
        var suffix = 0;
        var maxSuffix = Math.min(prevText.length, text.length) - start;
        while (
          suffix < maxSuffix &&
          prevText.charCodeAt(prevText.length - 1 - suffix) ===
            text.charCodeAt(text.length - 1 - suffix)
        ) {
          suffix++;
        }
        end = text.length - suffix;
        if (end < text.length && isLowSurrogate(text.charCodeAt(end))) {
          end++;
        }
      }
      return [start, end];
    }

    function $applyInsertedTextMarkIDs(
      flavor,
      editor,
      prevState,
      replaced,
      removed,
      splits,
      replacedForSure,
    ) {
      if (replacedForSure === void 0) {
        replacedForSure = false;
      }
      var selection = require("Lexical").$getSelection();
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        !selection.isCollapsed()
      ) {
        return;
      }
      var caret = selection.anchor;
      var caretNode = caret.getNode();
      var block = $getBlock(caretNode);
      if (block === null) {
        return;
      }

      var prevNodes = prevState._nodeMap;
      var _$isUnchangedInline = function $isUnchangedInline(element) {
        var hasUnits = false;
        for (
          var child = element.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          if (prevNodes.get(child.getKey()) !== child) {
            return false;
          }
          if (require("Lexical").$isElementNode(child) && child.isInline()) {
            if (!_$isUnchangedInline(child)) {
              return false;
            }
            hasUnits = true;
          } else if (
            !require("Lexical").$isTextNode(child) ||
            child.getTextContentSize() > 0
          ) {
            hasUnits = true;
          }
        }
        return hasUnits;
      };

      var $isContext = function $isContext(node) {
        if (prevNodes.get(node.getKey()) !== node) {
          return false;
        }
        if (require("Lexical").$isTextNode(node)) {
          return node.getTextContentSize() > 0;
        }
        return (
          !(require("Lexical").$isElementNode(node) && node.isInline()) ||
          _$isUnchangedInline(node)
        );
      };
      var $expand = function $expand(start, direction) {
        var node = start;
        while (node !== null && !$isContext(node)) {
          node =
            direction === "previous"
              ? node.getPreviousSibling()
              : node.getNextSibling();
        }
        return node;
      };

      var left;
      var right;
      if (caret.type === "element" && caret.key === block.getKey()) {
        right = block.getChildAtIndex(caret.offset);
        left =
          right !== null ? right.getPreviousSibling() : block.getLastChild();
      } else {
        var top = caretNode;
        for (
          var _parent = top.getParent();
          _parent !== null && !_parent.is(block);
          _parent = top.getParent()
        ) {
          top = _parent;
        }
        left = top.getPreviousSibling();
        right = top.getNextSibling();
      }
      var from = $expand(left, "previous");
      var to = $expand(right, "next");

      var $isNextBoundary = function $isNextBoundary(node) {
        var key = node.getKey();
        if (!prevNodes.has(key)) {
          return false;
        }
        var firstChild = require("Lexical").$isElementNode(node)
          ? node.getFirstChild()
          : null;
        return (
          prevNodes.get(key) === node ||
          firstChild === null ||
          prevNodes.get(firstChild.getKey()) === firstChild
        );
      };
      var parent = block.getParent();
      var first = block;
      var next = null;
      if (parent !== null) {
        while (first !== null && !prevNodes.has(first.getKey())) {
          first = first.getPreviousSibling();
        }
        next = block.getNextSibling();
        while (next !== null && !$isNextBoundary(next)) {
          next = next.getNextSibling();
        }
      } else if (!prevNodes.has(block.getKey())) {
        return;
      }
      var windows = [];
      for (
        var current = first !== null ? first : parent.getFirstChild();
        current !== null && current !== next;
        current = current.getNextSibling()
      ) {
        if (!require("Lexical").$isElementNode(current)) {
          return;
        }
        var isCaretBlock = current.is(block);
        var windowFrom = null;
        if (windows.length === 0 && first !== null) {
          windowFrom = isCaretBlock
            ? from
            : $expand(current.getLastChild(), "previous");
        }
        windows.push({
          block: current,
          from: windowFrom,
          to: isCaretBlock ? to : null,
        });
        if ((isCaretBlock && to !== null) || parent === null) {
          break;
        }
      }

      var dirtyElements = editor._dirtyElements;

      var nextNodes = editor._pendingEditorState._nodeMap;
      var $isUnchangedBlock = function $isUnchangedBlock(node) {
        var key = node.getKey();
        var prevNode = prevNodes.get(key);
        return (
          prevNode !== undefined &&
          prevNode === nextNodes.get(key) &&
          !dirtyElements.has(key)
        );
      };
      var afterSegments = $collectSegments(
        flavor,
        windows,
        [caret],
        $isUnchangedBlock,
      );
      var firstKey = first !== null ? first.getKey() : null;
      var nextKey = next !== null ? next.getKey() : null;
      var parentKey = parent !== null ? parent.getKey() : null;
      var blockKey = block.getKey();
      var fromKey = windows[0].from !== null ? windows[0].from.getKey() : null;
      var lastWindow = windows[windows.length - 1];
      var toKey = lastWindow.to !== null ? lastWindow.to.getKey() : null;
      var beforeSegments = prevState.read(
        function () {
          var prevWindows = [];
          var current;
          if (firstKey !== null) {
            current = require("Lexical").$getNodeByKey(firstKey);
            var prevParent = current && current.getParent();
            if ((prevParent ? prevParent.getKey() : null) !== parentKey) {
              return null;
            }
          } else {
            var _prevParent =
              parentKey !== null
                ? require("Lexical").$getNodeByKey(parentKey)
                : null;
            if (!require("Lexical").$isElementNode(_prevParent)) {
              return null;
            }
            current = _prevParent.getFirstChild();
          }
          var reachedTo = false;
          for (; current !== null; current = current.getNextSibling()) {
            if (current.getKey() === nextKey) {
              break;
            }
            if (!require("Lexical").$isElementNode(current)) {
              return null;
            }
            var prevWindow = {
              block: current,
              from: null,
              to: null,
            };
            if (prevWindows.length === 0 && fromKey !== null) {
              prevWindow.from = require("Lexical").$getNodeByKey(fromKey);
              if (
                prevWindow.from === null ||
                !current.is(prevWindow.from.getParent())
              ) {
                return null;
              }
            }
            prevWindows.push(prevWindow);
            if (toKey !== null && current.getKey() === blockKey) {
              prevWindow.to = require("Lexical").$getNodeByKey(toKey);
              if (
                prevWindow.to === null ||
                !current.is(prevWindow.to.getParent())
              ) {
                return null;
              }
              reachedTo = true;
              break;
            }
            if (parentKey === null) {
              break;
            }
          }
          if (
            toKey !== null ? !reachedTo : nextKey !== null && current === null
          ) {
            return null;
          }
          return $collectSegments(
            flavor,
            prevWindows,
            replaced || [],
            $isUnchangedBlock,
          );
        },
        {
          editor: editor,
        },
      );
      var caretAt = afterSegments.points[0];
      if (beforeSegments === null || caretAt < 0) {
        return;
      }

      var suffixLimit = afterSegments.length - caretAt;
      var prefixLimit = Math.max(
        0,
        Math.min(caretAt, beforeSegments.length - suffixLimit),
      );
      var _beforeSegments$point = beforeSegments.points,
        replacedStart = _beforeSegments$point[0],
        replacedEnd = _beforeSegments$point[1];
      if (replacedStart >= 0 && replacedEnd >= 0) {
        prefixLimit = Math.min(prefixLimit, replacedStart);
        suffixLimit = Math.min(
          suffixLimit,
          beforeSegments.length - replacedEnd,
        );
      }
      var prefix = sameEnd(afterSegments, beforeSegments, prefixLimit, false);
      var suffix = sameEnd(
        afterSegments,
        beforeSegments,
        Math.min(
          suffixLimit,
          Math.min(afterSegments.length, beforeSegments.length) - prefix,
        ),
        true,
      );
      var after = flattenSide(afterSegments, beforeSegments, prefix, suffix);
      var before = flattenSide(beforeSegments, afterSegments, prefix, suffix);
      var c = after.points[0];
      var n = after.codes.length;
      var m = before.codes.length;

      var k = n - c;
      if (k > m) {
        return;
      }
      for (var i = 1; i <= k; i++) {
        if (after.codes[n - i] !== before.codes[m - i]) {
          return;
        }
      }
      var e = m - k;
      var s = 0;
      while (s < c && s < e && after.codes[s] === before.codes[s]) {
        s++;
      }

      var normalized = editor._normalizedNodes;
      var absorbedNew = false;
      for (var key of normalized) {
        if (!prevNodes.has(key)) {
          var node = require("Lexical").$getNodeByKey(key);
          if (node === null || !node.isAttached()) {
            absorbedNew = true;
            break;
          }
        }
      }

      var $isNewText = function $isNewText(node) {
        var key = getSplitOrigin(splits, flavor, node.getKey());
        return !prevNodes.has(key) || (absorbedNew && normalized.has(key));
      };

      var replacedSelection = false;
      if (replaced !== null) {
        var _before$points = before.points,
          start = _before$points[0],
          end = _before$points[1];
        if (start >= 0 && end > start && end === e && start <= s) {
          replacedSelection = true;
          for (
            var _i4 = start;
            _i4 < c && replacedSelection && !replacedForSure;
            _i4++
          ) {
            replacedSelection =
              after.kinds[_i4] > LEAF || $isNewText(after.nodes[_i4]);
          }
          if (replacedSelection) {
            s = start;
          }
        }
      }

      var origins = new Map();
      var $getOrigin = function $getOrigin(node) {
        var keys = [];
        var origin = node.getPreviousSibling();
        while (origin !== null && !prevNodes.has(origin.getKey())) {
          var known = origins.get(origin.getKey());
          if (known !== undefined) {
            origin = known;
            break;
          }
          keys.push(origin.getKey());
          origin = origin.getPreviousSibling();
        }
        for (var _key8 of keys) {
          origins.set(_key8, origin);
        }
        return origin;
      };

      var splitOff = new Map();
      var $isSplitOffEntity = function $isSplitOffEntity(node) {
        var key = node.getKey();
        var result = splitOff.get(key);
        if (result === undefined) {
          var origin =
            require("Lexical").$isTextNode(node) && !prevNodes.has(key)
              ? $getOrigin(node)
              : null;
          result =
            require("Lexical").$isTextNode(origin) &&
            origin.constructor !== node.constructor &&
            $readNodeMarkIDs(flavor, origin) ===
              $readNodeMarkIDs(flavor, node) &&
            require("Lexical").$createTextNode("").constructor ===
              node.constructor;
          splitOff.set(key, result);
        }
        return result;
      };
      var ids = after.ids.slice();

      var $keep = function $keep(i, j) {
        if (
          after.kinds[i] === CHAR &&
          ids[i].length === 0 &&
          before.ids[j].length > 0
        ) {
          var _node = after.nodes[i];
          var _key9 = _node.getKey();
          if (
            _key9 !== before.nodes[j].getKey() &&
            ((!prevNodes.has(_key9) && !$hasMarkIDsState(flavor, _node)) ||
              (absorbedNew && normalized.has(_key9)))
          ) {
            ids[i] = without(before.ids[j], removed);
          }
        }
      };
      for (var _i5 = 0; _i5 < s; _i5++) {
        $keep(_i5, _i5);
      }
      for (var _i6 = c; _i6 < n; _i6++) {
        $keep(_i6, _i6 - c + e);
      }

      var gaps = [];
      var pairs = replacedSelection
        ? []
        : matchUnits(after.codes, s, c, before.codes, s, e);
      var i0 = s;
      var j0 = s;
      for (var _ref10 of pairs || []) {
        var _i7 = _ref10[0];
        var j = _ref10[1];
        if (_i7 > i0 || j > j0) {
          gaps.push([i0, _i7, j0, j]);
        }
        $keep(_i7, j);
        i0 = _i7 + 1;
        j0 = j + 1;
      }
      if (c > i0 || e > j0) {
        gaps.push([i0, c, j0, e]);
      }
      var unitIDs = function unitIDs(i) {
        return i >= 0 && i < n && after.kinds[i] <= LEAF ? ids[i] : NO_IDS;
      };

      var compared = new Set();
      for (var _node2 of before.nodes) {
        compared.add(_node2.getKey());
      }

      var insertedRanges = new Map();
      var $getInsertedRange = function $getInsertedRange(node, prevText) {
        var key = node.getKey();
        var range = insertedRanges.get(key);
        if (range === undefined) {
          range = getInsertedRange(
            prevText,
            node.getTextContent(),
            caret.type === "text" && caret.key === key ? caret.offset : -1,
          );
          insertedRanges.set(key, range);
        }
        return range;
      };

      var $isKeptUnit = function $isKeptUnit(i) {
        var node = after.nodes[i];
        var prevNode = prevNodes.get(node.getKey());
        if (prevNode === undefined) {
          return false;
        }
        if (
          !require("Lexical").$isTextNode(node) ||
          !require("Lexical").$isTextNode(prevNode)
        ) {
          return true;
        }

        var prevText = prevNode.__text;
        if (prevText === node.getTextContent()) {
          return true;
        }
        if (compared.has(node.getKey())) {
          return false;
        }
        var _$getInsertedRange = $getInsertedRange(node, prevText),
          start = _$getInsertedRange[0],
          end = _$getInsertedRange[1];
        return after.offsets[i] < start || after.offsets[i] >= end;
      };
      for (var _ref12 of gaps) {
        var g0 = _ref12[0];
        var g1 = _ref12[1];
        var r0 = _ref12[2];
        var r1 = _ref12[3];
        if (g1 === g0) {
          continue;
        }
        var kept = [];
        for (var _i8 = g0; _i8 < g1; _i8++) {
          kept.push(after.kinds[_i8] <= LEAF && $isKeptUnit(_i8));
        }

        var replacedIDs = null;
        for (var _j2 = r0; _j2 < r1; _j2++) {
          if (before.kinds[_j2] !== BREAK) {
            var unit = before.kinds[_j2] <= LEAF ? before.ids[_j2] : NO_IDS;
            replacedIDs =
              replacedIDs === null ? unit : intersect(replacedIDs, unit);
          }
        }

        for (var _start = g0; _start < g1; ) {
          if (kept[_start - g0]) {
            _start++;
            continue;
          }
          var _end2 = _start + 1;
          while (_end2 < g1 && !kept[_end2 - g0]) {
            _end2++;
          }
          var shared = intersect(unitIDs(_start - 1), unitIDs(_end2));
          if (replacedIDs !== null) {
            shared = union(shared, without(replacedIDs, removed));
          }
          for (var _i9 = _start; _i9 < _end2; _i9++) {
            if (after.kinds[_i9] <= LEAF) {
              var _node3 = after.nodes[_i9];
              var own =
                $isNewText(_node3) &&
                after.ids[_i9].length > 0 &&
                !$isSplitOffEntity(_node3)
                  ? after.ids[_i9]
                  : NO_IDS;
              ids[_i9] = union(own, shared);
            }
          }
          _start = _end2;
        }
      }
      for (var _i0 = 0; _i0 < n; ) {
        var _end3 = _i0 + 1;
        while (_end3 < n && after.nodes[_end3] === after.nodes[_i0]) {
          _end3++;
        }
        for (var u = _i0; u < _end3; u++) {
          if (
            after.kinds[u] <= LEAF &&
            !flavor.state.isEqual(ids[u], after.ids[u])
          ) {
            $setUnitIDs(flavor, after, ids, _i0, _end3, splits);
            break;
          }
        }
        _i0 = _end3;
      }
    }

    function registerMarkIDsState(flavor, editor) {
      for (var _ref14 of editor._nodes.values()) {
        var sharedNodeState = _ref14.sharedNodeState;
        var sharedConfigMap = sharedNodeState.sharedConfigMap;
        if (!sharedConfigMap.has(flavor.stateKey)) {
          sharedConfigMap.set(flavor.stateKey, flavor.state);
        }
      }
    }

    function getSplitOrigin(splits, flavor, key) {
      for (
        var entry = splits.get(key);
        entry !== undefined && entry.flavor !== flavor;
        entry = splits.get(key)
      ) {
        key = entry.origin;
      }
      return key;
    }
    var MARK_BASE_EXTENSION_NAME = "@lexical/mark/MarkBase";

    var MarkBaseExtension = {
      build: function build(_editor, _config, state) {
        return {
          flavors: state.getInitResult().flavors,
        };
      },
      init: function init() {
        return {
          flavors: new Map(),
          splits: new Map(),
        };
      },
      name: MARK_BASE_EXTENSION_NAME,
      register: function register(editor, _config, state) {
        var _state$getInitResult = state.getInitResult(),
          splits = _state$getInitResult.splits;
        return require("Lexical").mergeRegister(
          editor.registerUpdateListener(function () {
            return splits.clear();
          }),
          function () {
            return splits.clear();
          },
        );
      },
    };

    function defaultMarkAttribute(stateKey) {
      return (
        "data-lexical-" +
        stateKey.replace(/[A-Z]/g, function (letter) {
          return "-" + letter.toLowerCase();
        })
      );
    }
    function isMarkFlavorExtension(value) {
      return (
        typeof value === "object" && value !== null && "__markFlavor" in value
      );
    }

    function splitFlavorArgs(args) {
      if (isMarkFlavorExtension(args[0])) {
        var first = args[0],
          rest = babelHelpers.arrayLikeToArray(args).slice(1);
        return [first.__markFlavor].concat(Array.from(rest));
      }
      return [MarkStateExtension.__markFlavor].concat(Array.from(args));
    }

    function reportMarkIDs(init, tags) {
      if (init.listeners.size === 0) {
        return;
      }
      var ids = new Set(init.markIDNodeKeys.peek().keys());
      for (var entry of Array.from(init.listeners)) {
        var prev = entry.reported;
        var added = new Set();
        var removed = new Set();
        for (var id of ids) {
          if (!prev.has(id)) {
            added.add(id);
          }
        }
        for (var _id3 of prev) {
          if (!ids.has(_id3)) {
            removed.add(_id3);
          }
        }

        if ((added.size > 0 || removed.size > 0) && init.listeners.has(entry)) {
          entry.reported = ids;
          entry.listener({
            added: added,
            ids: ids,
            removed: removed,
            tags: tags,
          });
        }
      }
    }

    function createMarkFlavorExtension(
      name,
      stateKey,
      attribute,
      classNames,
      renderStateName,
      configDefaults,
    ) {
      var _require_LexicalHtml;
      var _require_Lexical;
      var flavor = {
        attribute: attribute,
        classNames: classNames,
        editsByEditor: new WeakMap(),
        isMarkableByEditor: new WeakMap(),
        name: name,
        renderDisabled:
          (_require_LexicalHtml = require("LexicalHtml")).createRenderState(
            renderStateName,
            function () {
              return false;
            },
          ),
        state: createMarkIDsState(stateKey),
        stateKey: stateKey,
      };

      var $isMarkableNodeMatch = function $isMarkableNodeMatch(node) {
        return $isMarkableNode(flavor, node);
      };
      var extension = Object.assign(
        (_require_Lexical = require("Lexical")).defineExtension({
          build: function build(editor, config, state) {
            var flavors = state.getDependency(MarkBaseExtension).init.flavors;
            for (var other of flavors.values()) {
              if (!(other.stateKey !== stateKey)) {
                formatDevErrorMessage(
                  "MarkBaseExtension: " +
                    other.name +
                    " and " +
                    name +
                    " both use stateKey " +
                    JSON.stringify(stateKey) +
                    ". Give each flavor its own stateKey.",
                );
              }
              if (!(other.attribute !== attribute)) {
                formatDevErrorMessage(
                  "MarkBaseExtension: " +
                    other.name +
                    " and " +
                    name +
                    " both render the attribute " +
                    attribute +
                    ". Give each flavor its own attribute.",
                );
              }
            }
            flavors.set(stateKey, extension);
            flavor.isMarkableByEditor.set(
              editor,
              compileMarkableNodes(config.markableNodes),
            );
            registerMarkIDsState(flavor, editor);
            var isMarkIDShown = config.isMarkIDShown,
              _markableNodes = config.markableNodes,
              signalConfig = babelHelpers.objectWithoutPropertiesLoose(
                config,
                _excluded,
              );
            return babelHelpers["extends"](
              {},
              require("LexicalExtensionNamedSignals").namedSignals(
                signalConfig,
              ),
              {
                isMarkIDShown: require("LexicalExtensionSignals").signal(
                  isMarkIDShown || isEveryMarkIDShown,
                ),
                markIDNodeKeys: state.getInitResult().markIDNodeKeys,
              },
            );
          },
          config: _require_Lexical.safeCast(
            babelHelpers["extends"](
              {
                disabled: false,
                exportIDsToHTML: false,
                isMarkIDShown: isEveryMarkIDShown,
                markableNodes: DEFAULT_MARKABLE_NODES,
              },
              configDefaults,
            ),
          ),
          dependencies: [
            _require_Lexical.configExtension(
              _require_LexicalHtml.DOMRenderExtension,
              {
                overrides: [
                  _require_LexicalHtml.domOverride(
                    [$isMarkableNodeMatch],
                    {
                      $decorateDOM: function $decorateDOM(
                        node,
                        _prevNode,
                        dom,
                        editor,
                      ) {
                        return $decorateMarkIDs(flavor, node, dom, editor);
                      },
                    },
                    {
                      disabledForEditor: function disabledForEditor(ctx) {
                        return ctx.get(flavor.renderDisabled);
                      },
                    },
                  ),
                  _require_LexicalHtml.domOverride([$isMarkableNodeMatch], {
                    $exportDOM: function $exportDOM(node, $next, editor) {
                      var output = $next();
                      var dep =
                        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
                          editor,
                          name,
                        );
                      if (!dep || !dep.output.exportIDsToHTML.peek()) {
                        return output;
                      }
                      var ids = $readNodeMarkIDs(flavor, node);
                      if (
                        ids.length > 0 &&
                        require("Lexical").isHTMLElement(output.element)
                      ) {
                        output.element.setAttribute(attribute, ids.join(" "));
                      }
                      return output;
                    },
                  }),
                ],
              },
            ),
            _require_Lexical.configExtension(
              _require_LexicalHtml.DOMImportExtension,
              {
                rules: [createMarkIDsImportRule(flavor)],
              },
            ),
            MarkBaseExtension,
          ],
          init: function init() {
            return {
              listeners: new Set(),
              markIDNodeKeys: require("LexicalExtensionSignals").signal(
                new Map(),
              ),
            };
          },
          name: name,
          register: function register(editor, _config, state) {
            var _state$getOutput = state.getOutput(),
              disabled = _state$getOutput.disabled,
              isMarkIDShown = _state$getOutput.isMarkIDShown;
            var init = state.getInitResult();
            var splits = state.getDependency(MarkBaseExtension).init.splits;
            return require("Lexical").mergeRegister(
              require("LexicalExtensionSignals").effect(function () {
                var isDisabled = disabled.value;
                require("LexicalHtml").$setRenderContextValue(
                  flavor.renderDisabled,
                  isDisabled,
                  editor,
                );
                if (!isDisabled) {
                  return registerMarkState(flavor, editor, init, splits);
                }
              }),
              registerMarkIDShownRerender(
                editor,
                isMarkIDShown,
                disabled,
                init.markIDNodeKeys,
              ),
            );
          },
        }),
        {
          __markFlavor: flavor,
          attribute: attribute,
          stateKey: stateKey,
        },
      );
      return extension;
    }

    function defineMarkExtension(definition) {
      var name = definition.name,
        className = definition.className,
        overlapClassName = definition.overlapClassName,
        _definition$config = definition.config,
        config = _definition$config === void 0 ? {} : _definition$config;
      var stateKey = definition.stateKey;
      if (
        !(
          isValidMarkID(stateKey) &&
          stateKey !== MARK_STATE_KEY &&
          stateKey !== "__proto__"
        )
      ) {
        formatDevErrorMessage(
          "defineMarkExtension: invalid stateKey " +
            JSON.stringify(stateKey) +
            " for " +
            name +
            '. Use a non-empty name without whitespace, other than "markIds" (the key of MarkStateExtension) and "__proto__", such as "commentIds".',
        );
      }
      var classes = {
        mark: className,
        overlap: overlapClassName,
      };
      return createMarkFlavorExtension(
        name,
        stateKey,

        (definition.attribute || defaultMarkAttribute(stateKey)).toLowerCase(),
        function () {
          return classes;
        },
        "markStateDisabled:" + stateKey,
        config,
      );
    }

    function registerMarkIDsListener(editor, flavor, listener) {
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          flavor.name,
        );
      if (!(dep !== undefined)) {
        formatDevErrorMessage(
          "registerMarkIDsListener: the editor was not built with " +
            flavor.name +
            ". Add it to the dependencies of the extension the editor is built from.",
        );
      }
      var init = dep.init,
        output = dep.output;

      var ids = output.disabled.peek()
        ? new Set()
        : new Set(output.markIDNodeKeys.peek().keys());

      if (ids.size > 0) {
        listener({
          added: ids,
          ids: ids,
          removed: new Set(),
          tags: new Set(),
        });
      }
      var entry = {
        listener: listener,
        reported: ids,
      };
      init.listeners.add(entry);
      return function () {
        init.listeners["delete"](entry);
      };
    }

    function $getMarkIDsByFlavor(node) {
      var out = {};
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          require("Lexical").$getEditor(),
          MARK_BASE_EXTENSION_NAME,
        );
      if (dep) {
        for (var _ref16 of dep.output.flavors) {
          var stateKey = _ref16[0];
          var extension = _ref16[1];
          out[stateKey] = $getMarkableIDs(extension.__markFlavor, node).slice();
        }
      }
      return out;
    }

    var MarkStateExtension = createMarkFlavorExtension(
      MARK_STATE_EXTENSION_NAME,
      MARK_STATE_KEY,
      MARK_STATE_IDS_ATTRIBUTE,

      function (editor) {
        return {
          mark: editor._config.theme.mark,
          overlap: editor._config.theme.markOverlap,
        };
      },
      "markStateDisabled",
      {},
    );

    function registerMarkIDShownRerender(
      editor,
      isMarkIDShown,
      disabled,
      markIDNodeKeys,
    ) {
      var prev = isMarkIDShown.peek();
      var scheduled = false;
      var disposed = false;
      var _rerender = function rerender() {
        scheduled = false;
        if (
          disposed ||
          disabled.peek() ||
          editor.getRootElement() === null ||
          markIDNodeKeys.peek().size === 0
        ) {
          return;
        }

        if (editor._pendingEditorState !== null) {
          scheduled = true;
          editor.update(function () {}, {
            onUpdate: _rerender,
          });
          return;
        }

        if (editor._updating) {
          scheduled = true;
          Promise.resolve().then(_rerender);
          return;
        }
        editor.update(require("Lexical").$fullReconcile, {
          discrete: true,
          tag: require("Lexical").SKIP_DOM_SELECTION_TAG,
        });
      };
      var unregister = require("LexicalExtensionSignals").effect(function () {
        var next = isMarkIDShown.value;
        if (next !== prev) {
          prev = next;

          if (!scheduled) {
            _rerender();
          }
        }
      });
      return function () {
        disposed = true;
        unregister();
      };
    }

    function $unwrapMarkNode(node) {
      var children = node.getChildren();
      var target = null;
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        if (target === null) {
          node.insertBefore(child);
        } else {
          target.insertAfter(child);
        }
        target = child;
      }
      node.remove();
    }
    function $wrapSelectionInMarkNode(selection, isBackward, id, createNode) {
      var forwardSelection = require("Lexical").$createRangeSelection();
      var _ref17 = selection.isBackward()
          ? [selection.focus, selection.anchor]
          : [selection.anchor, selection.focus],
        startPoint = _ref17[0],
        endPoint = _ref17[1];
      forwardSelection.anchor.set(
        startPoint.key,
        startPoint.offset,
        startPoint.type,
      );
      forwardSelection.focus.set(endPoint.key, endPoint.offset, endPoint.type);
      var currentNodeParent;
      var lastCreatedMarkNode;

      var nodes = forwardSelection.extract();

      for (var node of nodes) {
        if (
          require("Lexical").$isElementNode(lastCreatedMarkNode) &&
          lastCreatedMarkNode.isParentOf(node)
        ) {
          continue;
        }
        var targetNode = null;
        if (require("Lexical").$isTextNode(node)) {
          targetNode = node;
        } else if ($isMarkNode(node)) {
          continue;
        } else if (
          (require("Lexical").$isElementNode(node) ||
            require("Lexical").$isDecoratorNode(node)) &&
          node.isInline()
        ) {
          targetNode = node;
        }
        if (targetNode !== null) {
          if (targetNode && targetNode.is(currentNodeParent)) {
            continue;
          }
          var parentNode = targetNode.getParent();
          if (parentNode == null || !parentNode.is(currentNodeParent)) {
            lastCreatedMarkNode = undefined;
          }
          currentNodeParent = parentNode;
          if (lastCreatedMarkNode === undefined) {
            var createMarkNode = createNode || $createMarkNode;
            lastCreatedMarkNode = createMarkNode([id]);
            targetNode.insertBefore(lastCreatedMarkNode);
          }

          lastCreatedMarkNode.append(targetNode);
        } else {
          currentNodeParent = undefined;
          lastCreatedMarkNode = undefined;
        }
      }

      if (require("Lexical").$isElementNode(lastCreatedMarkNode)) {
        if (isBackward) {
          lastCreatedMarkNode.selectStart();
        } else {
          lastCreatedMarkNode.selectEnd();
        }
      }
    }
    function $getMarkIDs(node, offset) {
      var currentNode = node;
      while (currentNode !== null) {
        if ($isMarkNode(currentNode)) {
          return currentNode.getIDs();
        } else if (
          require("Lexical").$isTextNode(currentNode) &&
          offset === currentNode.getTextContentSize()
        ) {
          var nextSibling = currentNode.getNextSibling();
          if ($isMarkNode(nextSibling)) {
            return nextSibling.getIDs();
          }
        }
        currentNode = currentNode.getParent();
      }
      return null;
    }

    var MarkExtension = {
      name: "LexicalMark",
      nodes: function nodes() {
        return [_MarkNode];
      },
    };

    exports.$addMarkID = $addMarkID;
    exports.$createMarkNode = $createMarkNode;
    exports.$getMarkIDs = $getMarkIDs;
    exports.$getMarkIDsAtSelection = $getMarkIDsAtSelection;
    exports.$getMarkIDsByFlavor = $getMarkIDsByFlavor;
    exports.$getNodeMarkIDs = $getNodeMarkIDs;
    exports.$isInlineDecoratorNode = $isInlineDecoratorNode;
    exports.$isMarkNode = $isMarkNode;
    exports.$migrateMarkNodesToMarkState = $migrateMarkNodesToMarkState;
    exports.$removeMarkID = $removeMarkID;
    exports.$unwrapMarkNode = $unwrapMarkNode;
    exports.$wrapSelectionInMarkNode = $wrapSelectionInMarkNode;
    exports.DEFAULT_MARKABLE_NODES = DEFAULT_MARKABLE_NODES;
    exports.MARK_STATE_IDS_ATTRIBUTE = MARK_STATE_IDS_ATTRIBUTE;
    exports.MARK_STATE_KEY = MARK_STATE_KEY;
    exports.MarkBaseExtension = MarkBaseExtension;
    exports.MarkExtension = MarkExtension;
    exports.MarkNode = _MarkNode;
    exports.MarkStateExtension = MarkStateExtension;
    exports.defineMarkExtension = defineMarkExtension;
    exports.registerMarkIDsListener = registerMarkIDsListener;
  },
  null,
);
