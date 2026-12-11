__d(
  "LexicalMark.dev",
  [
    "Lexical",
    "LexicalClipboard",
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
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == typeof i ? i : i + "";
    }
    function _toPrimitive(t, r) {
      if ("object" != typeof t || !t) return t;
      var e =
        t[typeof Symbol === "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != typeof i) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }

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
    var NO_IDS$2 = [];
    var _MarkNode = (function (_Lexical$ElementNode) {
      function MarkNode(ids, key) {
        var _this;
        if (ids === void 0) {
          ids = NO_IDS$2;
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
        ids = NO_IDS$2;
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
        : NO_IDS$1;
    }
    var NO_IDS$1 = [];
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
          return $getMarkableIDs(flavor, $getAdjacentLeaf(node, "next"));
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
      return NO_IDS$1;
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

    var BINDING_UPDATE_TAGS = [
      "lexical-y-normalize",
      "lexical-y-refresh",
      "lexical-y-registration",
    ];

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
        compositionKept: false,
        removed: new Set(),
        replaced: null,
      };
      flavor.editsByEditor.set(editor, edit);
      var setKey = function setKey(key, ids) {
        var prev = idsByKey.get(key) || NO_IDS$1;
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
            setKey(key, NO_IDS$1);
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
                    : NO_IDS$1,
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
            setKey(key, NO_IDS$1);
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
              edit.compositionKept = false;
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
              var base = compositionBase;
              var rebased = editorState.read(
                function () {
                  var key = editor._compositionKey;
                  var node =
                    key !== null ? require("Lexical").$getNodeByKey(key) : null;
                  var composing = node !== null ? $getBlock(node) : null;
                  return composing !== null &&
                    !dirtyElements.has(composing.getKey())
                    ? base
                    : $rebaseCompositionBase(
                        editor,
                        base,
                        prevEditorState,
                        editorState,
                      );
                },
                {
                  editor: editor,
                },
              );
              if (rebased === null) {
                compositionTainted = true;
              } else if (rebased !== base) {
                compositionBase = rebased;
                compositionReplaced = null;
              }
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
                    setKey(key, NO_IDS$1);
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
            require("Lexical").$hasUpdateTag(require("Lexical").HISTORIC_TAG) ||
            BINDING_UPDATE_TAGS.some(require("Lexical").$hasUpdateTag)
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
                  : edit.compositionKept
                    ? null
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
            edit.compositionKept = false;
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
          edit.compositionKept = false;
          forgetEdits(edit);
          if (flavor.editsByEditor.get(editor) === edit) {
            flavor.editsByEditor["delete"](editor);
          }

          output.value = new Map();
        },
      );
    }

    function $rebaseCompositionBase(editor, base, prev, next) {
      var key = editor._compositionKey;
      var prevSelection = prev._selection;
      var nextSelection = next._selection;
      var prevNode = key !== null ? prev._nodeMap.get(key) : undefined;
      var nextNode = key !== null ? next._nodeMap.get(key) : undefined;
      if (
        key === null ||
        !require("Lexical").$isTextNode(prevNode) ||
        !require("Lexical").$isTextNode(nextNode) ||
        !require("Lexical").$isRangeSelection(prevSelection) ||
        !require("Lexical").$isRangeSelection(nextSelection) ||
        prevSelection.anchor.key !== key ||
        nextSelection.anchor.key !== key ||
        !nextSelection.isCollapsed()
      ) {
        return null;
      }
      var baseNode = base._nodeMap.get(key);
      var baseText = require("Lexical").$isTextNode(baseNode)
        ? baseNode.__text
        : "";
      var prevText = prevNode.__text;
      var nextText = nextNode.__text;
      var _getInsertedRange = getInsertedRange(
          baseText,
          prevText,
          prevSelection.anchor.offset,
        ),
        start = _getInsertedRange[0],
        end = _getInsertedRange[1];
      var composed = prevText.slice(start, end);

      var replaced = baseText.slice(
        start,
        Math.max(start, baseText.length - (prevText.length - end)),
      );
      var caret = nextSelection.anchor.offset;
      var from = caret - composed.length;
      if (from < 0 || nextText.slice(from, caret) !== composed) {
        return null;
      }

      var node = require("Lexical").$cloneWithProperties(nextNode);

      node.__text = nextText.slice(0, from) + replaced + nextText.slice(caret);
      var selection = nextSelection.clone();
      selection.anchor.set(key, from, "text");
      selection.focus.set(key, from, "text");
      var state = next.clone(selection);
      state._nodeMap = new Map(next._nodeMap).set(key, node);
      return state;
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
        var sibling =
          direction === "previous"
            ? current.getPreviousSibling()
            : current.getNextSibling();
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
          var child =
            direction === "previous"
              ? leaf.getLastChild()
              : leaf.getFirstChild();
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
        windows: windows.length,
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
          add(node, BREAK, "\u0000", "", NO_IDS$1);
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
          add(node, OPAQUE, "\u0001" + key, "", NO_IDS$1);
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
            add(block, BREAK, "\u0000", "", NO_IDS$1);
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
        ? NO_IDS$1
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

    function normalizeMarkIDs(ids) {
      return ids.length === 0
        ? NO_IDS$1
        : Array.from(new Set(ids.filter(isValidMarkID))).sort();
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
        var isIntersection = flavor.unsplittableText !== null;
        var all = ids[start];
        for (var _i3 = start + 1; _i3 < end; _i3++) {
          all = isIntersection
            ? intersect(all, ids[_i3])
            : union(all, ids[_i3]);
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
          var _node2 = after.nodes[i];
          var _key9 = _node2.getKey();
          if (
            _key9 !== before.nodes[j].getKey() &&
            ((!prevNodes.has(_key9) && !$hasMarkIDsState(flavor, _node2)) ||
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
        return i >= 0 && i < n && after.kinds[i] <= LEAF ? ids[i] : NO_IDS$1;
      };
      var $getInsertedTextIDs = flavor.$getInsertedTextIDs;

      var compared = new Set();
      for (var _node3 of before.nodes) {
        compared.add(_node3.getKey());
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

      if (
        flavor.textChanges !== null &&
        windows.length === 1 &&
        beforeSegments.windows === 1 &&
        first !== null &&
        first.is(block) &&
        flavor.textChanges.$revise(
          flavor,
          flavor.textChanges,
          editor,
          prevState,
          after,
          before,
          gaps,
          c,
          block,
          splits,
          $isKeptUnit,
        )
      ) {
        return;
      }

      var insertedUnits = new Set();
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
            var unit = before.kinds[_j2] <= LEAF ? before.ids[_j2] : NO_IDS$1;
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
          for (var _i9 = _start; _i9 < _end2; _i9++) {
            insertedUnits.add(_i9);
          }
          var beforeIDs = unitIDs(_start - 1);
          var afterIDs = unitIDs(_end2);
          var shared = intersect(beforeIDs, afterIDs);
          var replacedKept =
            replacedIDs !== null ? without(replacedIDs, removed) : null;
          if (replacedKept !== null) {
            shared = union(shared, replacedKept);
          }

          var custom = new Map();
          for (var _i0 = _start; _i0 < _end2; _i0++) {
            if (after.kinds[_i0] <= LEAF) {
              var _node4 = after.nodes[_i0];
              var own =
                $isNewText(_node4) &&
                after.ids[_i0].length > 0 &&
                !$isSplitOffEntity(_node4)
                  ? after.ids[_i0]
                  : NO_IDS$1;
              if ($getInsertedTextIDs === null) {
                ids[_i0] = union(own, shared);
                continue;
              }
              var customIDs = custom.get(_node4);
              if (customIDs === undefined) {
                customIDs = normalizeMarkIDs(
                  $getInsertedTextIDs({
                    afterIDs: afterIDs,
                    afterNode:
                      _end2 < n && after.kinds[_end2] <= LEAF
                        ? after.nodes[_end2]
                        : null,
                    beforeIDs: beforeIDs,
                    beforeNode:
                      _start > 0 && after.kinds[_start - 1] <= LEAF
                        ? after.nodes[_start - 1]
                        : null,
                    defaultIDs: union(own, shared),
                    node: _node4,
                    ownIDs: own,
                    replacedIDs: replacedKept,
                  }),
                );
                custom.set(_node4, customIDs);
              }
              ids[_i0] = customIDs;
            }
          }
          _start = _end2;
        }
      }
      if (
        flavor.unsplittableText !== null &&
        insertedUnits.size > 0 &&
        flavor.unsplittableText.$takesOutInsertions() &&
        $takeOutUnsplittableInsertions(flavor, after, ids, insertedUnits, caret)
      ) {
        flavor.unsplittableText.$onInsertionRemoved();
        return;
      }
      for (var _i1 = 0; _i1 < n; ) {
        var _end3 = _i1 + 1;
        while (_end3 < n && after.nodes[_end3] === after.nodes[_i1]) {
          _end3++;
        }
        for (var u = _i1; u < _end3; u++) {
          if (
            after.kinds[u] <= LEAF &&
            !flavor.state.isEqual(ids[u], after.ids[u])
          ) {
            $setUnitIDs(flavor, after, ids, _i1, _end3, splits);
            break;
          }
        }
        _i1 = _end3;
      }
    }

    function $takeOutUnsplittableInsertions(
      flavor,
      after,
      ids,
      inserted,
      caret,
    ) {
      var n = after.codes.length;
      var changed = false;
      for (var i = 0; i < n; ) {
        var node = after.nodes[i];
        var end = i + 1;
        while (end < n && after.nodes[end] === node) {
          end++;
        }
        var start = i;
        i = end;
        if (
          !require("Lexical").$isTextNode(node) ||
          $splitsIntoOwnClass(node)
        ) {
          continue;
        }
        var hasInserted = false;
        var hasKept = false;
        var isMixed = false;
        for (var u = start; u < end; u++) {
          if (inserted.has(u)) {
            hasInserted = true;
          } else {
            hasKept = true;
          }
          isMixed = isMixed || !flavor.state.isEqual(ids[u], ids[start]);
        }
        if (!hasInserted || !hasKept || !isMixed) {
          continue;
        }
        var isCaretNode = caret.type === "text" && caret.key === node.getKey();
        var caretOffset = caret.offset;

        for (var _u = end - 1; _u >= start; _u--) {
          if (inserted.has(_u) && after.kinds[_u] === CHAR) {
            var offset = after.offsets[_u];
            var size = after.codes[_u].length;
            node.spliceText(offset, size, "");
            if (isCaretNode && caretOffset > offset) {
              caretOffset -= Math.min(size, caretOffset - offset);
            }
            changed = true;
          }
        }
        if (isCaretNode) {
          node.select(caretOffset, caretOffset);
        }
      }
      return changed;
    }

    function $getAncestorIn(node, parentKey) {
      for (
        var current = node;
        current !== null;
        current = current.getParent()
      ) {
        var parent = current.getParent();
        if (parent !== null && parent.getKey() === parentKey) {
          return current;
        }
      }
      return null;
    }

    function isCharacterCode(code) {
      var first = code.charCodeAt(0);
      return first !== 3 && first !== 4;
    }

    function $reviseTextChange(
      flavor,
      policy,
      editor,
      prevState,
      after,
      before,
      gaps,
      c,
      block,
      splits,
      $isKeptUnit,
    ) {
      var n = after.codes.length;
      var leafAt = function leafAt(i) {
        return i >= 0 && i < n && after.kinds[i] <= LEAF
          ? after.nodes[i]
          : null;
      };
      var afterKeys = new Set();
      for (var _node5 of after.nodes) {
        afterKeys.add(_node5.getKey());
      }
      var revised = false;
      var caretTarget = null;

      for (var g = gaps.length - 1; g >= 0; g--) {
        var _gaps$g = gaps[g],
          _g = _gaps$g[0],
          _g2 = _gaps$g[1],
          r0 = _gaps$g[2],
          r1 = _gaps$g[3];
        if (r1 === r0) {
          continue;
        }
        var simple = true;
        for (var i = _g; i < _g2 && simple; i++) {
          simple = after.kinds[i] <= LEAF;
        }
        var pieces = [];
        for (var j = r0; j < r1 && simple; j++) {
          var isText = before.kinds[j] === CHAR;
          simple =
            before.kinds[j] <= LEAF &&
            (!isText || isCharacterCode(before.codes[j]));
          var _last = pieces[pieces.length - 1];
          var text = isText ? before.codes[j] : "";
          if (_last !== undefined && _last.node === before.nodes[j]) {
            _last.text += text;
          } else {
            pieces.push({
              ids: before.ids[j],
              node: before.nodes[j],
              text: text,
            });
          }
        }
        if (!simple) {
          continue;
        }
        var leftNode = leafAt(_g - 1);
        var rightNode = leafAt(_g);
        var afterNode = leafAt(_g2);
        var restored = [];
        var _loop = function _loop() {
            var prevNode = piece.node;

            var key = prevNode.__key;
            var parentKey = prevNode.__parent;
            var current = require("Lexical").$getNodeByKey(key);
            if (
              parentKey === null ||
              (current !== null && current.isAttached() && !afterKeys.has(key))
            ) {
              return 0;
            }
            var ids = policy.$getDeletedTextIDs({
              afterNode: afterNode,
              beforeNode: leftNode,
              ids: piece.ids,
              node: prevNode,
            });
            if (ids === null) {
              return 0;
            }

            var cursor = restored[restored.length - 1];
            var anchor =
              cursor !== undefined ? $getAncestorIn(cursor, parentKey) : null;
            var insertAfter = true;
            if (anchor === null && leftNode !== null) {
              anchor = $getAncestorIn(leftNode, parentKey);
              if (leftNode === rightNode) {
                if (
                  anchor === leftNode &&
                  require("Lexical").$isTextNode(leftNode)
                ) {
                  var _parts = leftNode.splitText(after.offsets[_g]);
                  for (var p = 1; p < _parts.length; p++) {
                    splits.set(_parts[p].getKey(), {
                      flavor: flavor,
                      origin: leftNode.getKey(),
                    });
                  }
                  leftNode = anchor = _parts[0];
                  rightNode = _parts.length > 1 ? _parts[1] : null;
                } else {
                  anchor = null;
                }
              }
            }
            if (
              anchor === null &&
              rightNode !== null &&
              rightNode !== leftNode
            ) {
              anchor = $getAncestorIn(rightNode, parentKey);
              insertAfter = false;
            }
            if (anchor === null && !(n === 0 && parentKey === block.getKey())) {
              return 0;
            }
            var node = require("Lexical").$parseSerializedNode(
              prevState.read(
                function () {
                  return prevNode.exportJSON();
                },
                {
                  editor: editor,
                },
              ),
            );
            if (require("Lexical").$isTextNode(node)) {
              node.setTextContent(piece.text);
            }
            require("Lexical").$setState(
              node,
              flavor.state,
              normalizeMarkIDs(ids),
            );
            if (anchor === null) {
              block.append(node);
            } else if (insertAfter) {
              anchor.insertAfter(node);
            } else {
              anchor.insertBefore(node);
            }
            restored.push(node);
          },
          _ret;
        for (var piece of pieces) {
          _ret = _loop();
          if (_ret === 0) continue;
        }
        if (restored.length > 0) {
          revised = true;
          if (_g === _g2 && _g2 === c) {
            caretTarget = restored[0];
          }
        }
      }
      if (revised) {
        if (require("Lexical").$isTextNode(caretTarget)) {
          caretTarget.select(0, 0);
        } else if (caretTarget !== null) {
          caretTarget.selectPrevious();
        }
        return true;
      }

      var last = gaps[gaps.length - 1];
      if (last === undefined || last[1] !== c || last[1] === last[0]) {
        return false;
      }
      var g0 = last[0],
        g1 = last[1];
      var node = after.nodes[g0];
      var next = leafAt(g1);
      var size = 0;
      for (var _i10 = g0; _i10 < g1; _i10++) {
        if (
          after.kinds[_i10] !== CHAR ||
          after.nodes[_i10] !== node ||
          !isCharacterCode(after.codes[_i10]) ||
          $isKeptUnit(_i10)
        ) {
          return false;
        }
        size += after.codes[_i10].length;
      }
      var start = after.offsets[g0];
      if (
        !require("Lexical").$isTextNode(node) ||
        next === null ||
        !policy.$isInsertedTextMovedPast(next, leafAt(g0 - 1))
      ) {
        return false;
      }
      var isWhole = start === 0 && size === node.getTextContentSize();
      if (!isWhole && !$splitsIntoOwnClass(node)) {
        return false;
      }
      var parts = isWhole
        ? [node]
        : node.splitText.apply(
            node,
            Array.from(start > 0 ? [start] : []).concat(
              Array.from(
                start + size < node.getTextContentSize() ? [start + size] : [],
              ),
            ),
          );
      for (var p = 1; p < parts.length; p++) {
        splits.set(parts[p].getKey(), {
          flavor: flavor,
          origin: node.getKey(),
        });
      }
      var moved = parts[start > 0 ? 1 : 0];
      var target = null;
      for (
        var leaf = $getAdjacentLeaf(moved, "next");
        leaf !== null && policy.$isInsertedTextMovedPast(leaf, null);
        leaf = $getAdjacentLeaf(leaf, "next")
      ) {
        target = leaf;
      }
      if (target === null) {
        return parts.length > 1;
      }
      target.insertAfter(moved);
      var end = moved.getTextContentSize();
      moved.select(end, end);
      return true;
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

    function $keepReplacedSelection(editor) {
      var base =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          MARK_BASE_EXTENSION_NAME,
        );
      if (base) {
        for (var extension of base.output.flavors.values()) {
          var edit = extension.__markFlavor.editsByEditor.get(editor);
          if (edit) {
            edit.replaced = null;
            edit.compositionKept = true;
          }
        }
      }
    }

    function $recordSplitPieces(extension, origin, pieces) {
      var base =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          require("Lexical").$getEditor(),
          MARK_BASE_EXTENSION_NAME,
        );
      if (base) {
        for (var piece of pieces) {
          if (!piece.is(origin)) {
            base.init.splits.set(piece.getKey(), {
              flavor: extension.__markFlavor,
              origin: origin.getKey(),
            });
          }
        }
      }
    }

    function $getMarkIDNodes(extension, id) {
      var flavor = extension.__markFlavor;
      return (
        $getMarkIDCandidates(flavor, id) ||
        $markableNodesIn(flavor, require("Lexical").$getRoot())
      ).filter(function (node) {
        return $readNodeMarkIDs(flavor, node).includes(id);
      });
    }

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
      $getInsertedTextIDs,
      textChanges,
      unsplittableText,
    ) {
      if (unsplittableText === void 0) {
        unsplittableText = null;
      }
      var flavor = {
        $getInsertedTextIDs: $getInsertedTextIDs,
        attribute: attribute,
        classNames: classNames,
        editsByEditor: new WeakMap(),
        isMarkableByEditor: new WeakMap(),
        name: name,
        renderDisabled: require("LexicalHtml").createRenderState(
          renderStateName,
          function () {
            return false;
          },
        ),
        state: createMarkIDsState(stateKey),
        stateKey: stateKey,
        textChanges: textChanges,
        unsplittableText: unsplittableText,
      };

      var $isMarkableNodeMatch = function $isMarkableNodeMatch(node) {
        return $isMarkableNode(flavor, node);
      };
      var extension = Object.assign(
        require("Lexical").defineExtension({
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
          config: require("Lexical").safeCast(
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
            require("Lexical").configExtension(
              require("LexicalHtml").DOMRenderExtension,
              {
                overrides: [
                  require("LexicalHtml").domOverride(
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
                  require("LexicalHtml").domOverride([$isMarkableNodeMatch], {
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
            require("Lexical").configExtension(
              require("LexicalHtml").DOMImportExtension,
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
              registerMarkIDShownRerender(editor, isMarkIDShown, function () {
                return !disabled.peek() && init.markIDNodeKeys.peek().size > 0;
              }),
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
        definition.$getInsertedTextIDs || null,
        definition.__textChanges || null,
        definition.__unsplittableText || null,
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
      null,
      null,
    );

    function registerMarkIDShownRerender(
      editor,
      isMarkIDShown,
      hasMarksToRender,
    ) {
      var prev = isMarkIDShown.peek();
      var scheduled = false;
      var disposed = false;
      var _rerender = function rerender() {
        scheduled = false;
        if (
          disposed ||
          editor.getRootElement() === null ||
          !hasMarksToRender()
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

    var SUGGESTED_INSERTION_STATE_KEY = "suggestedInsertionIds";

    var SUGGESTED_DELETION_STATE_KEY = "suggestedDeletionIds";
    var SUGGESTED_INSERTION_NAME = "@lexical/mark/SuggestedInsertion";
    var SUGGESTED_DELETION_NAME = "@lexical/mark/SuggestedDeletion";
    var SUGGESTION_NAME = "@lexical/mark/Suggestion";

    var SUGGESTION_REFUSED_COMMAND = _require_Lexical.createCommand(
      "SUGGESTION_REFUSED_COMMAND",
    );

    function getSuggestionDependency(editor) {
      return require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
        editor,
        SUGGESTION_NAME,
      );
    }
    function createRandomSuggestionID(_author) {
      var crypto = globalThis.crypto;
      return crypto && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).slice(2);
    }
    function isOwnSuggestionID(dep, id) {
      var isOwn = dep.output.isOwnSuggestion.peek();
      return isOwn !== null
        ? isOwn(id, dep.output.author.peek())
        : dep.init.session.minted.has(id);
    }
    function mintSuggestionID(dep) {
      var id = dep.output.createSuggestionID.peek()(dep.output.author.peek());
      if (!(typeof id === "string" && id !== "" && !/\s/.test(id))) {
        formatDevErrorMessage(
          "SuggestionExtension: createSuggestionID returned " +
            JSON.stringify(id) +
            ", a suggestion id must be a non-empty string without whitespace",
        );
      }
      dep.init.session.minted.add(id);
      return id;
    }
    function $insertionIDs(node) {
      return require("Lexical").$getState(
        node,
        SuggestedInsertionExtension.__markFlavor.state,
      );
    }
    function $deletionIDs(node) {
      return require("Lexical").$getState(
        node,
        SuggestedDeletionExtension.__markFlavor.state,
      );
    }

    function $hasSuggestionID(node, id) {
      return (
        node !== null &&
        ($deletionIDs(node).includes(id) || $insertionIDs(node).includes(id))
      );
    }

    function $getInsertedTextInsertionIDs(context) {
      var dep = getSuggestionDependency(require("Lexical").$getEditor());
      if (!dep || !dep.output.suggesting.peek()) {
        return context.beforeIDs.filter(function (id) {
          return context.afterIDs.includes(id);
        });
      }
      var session = dep.init.session;

      for (var own of context.ownIDs) {
        if (session.assigned.has(own)) {
          return [own];
        }
      }
      var isOwn = function isOwn(candidate) {
        return isOwnSuggestionID(dep, candidate);
      };
      var gesture = session.gestureID;

      var id =
        session.replacementID !== null
          ? session.replacementID
          : gesture !== null &&
              context.beforeNode !== null &&
              $deletionIDs(context.beforeNode).includes(gesture)
            ? gesture
            : context.beforeIDs.find(isOwn) || context.afterIDs.find(isOwn);
      if (id === undefined) {
        id =
          gesture !== null &&
          ($hasSuggestionID(context.beforeNode, gesture) ||
            $hasSuggestionID(context.afterNode, gesture))
            ? gesture
            : session.pendingID || mintSuggestionID(dep);
      }
      session.assigned.add(id);
      session.pendingID = id;
      session.gestureID = id;
      return [id];
    }

    function $getInsertedTextDeletionIDs() {
      return [];
    }

    function $getDeletedTextDeletionIDs(context) {
      var dep = getSuggestionDependency(require("Lexical").$getEditor());
      if (!dep || !dep.output.suggesting.peek()) {
        return null;
      }

      if (require("Lexical").$isLineBreakNode(context.node)) {
        return null;
      }
      var session = dep.init.session;
      var insertionIDs = require("Lexical").$getState(
        context.node,
        SuggestedInsertionExtension.__markFlavor.state,
        require("Lexical").NODE_STATE_DIRECT,
      );
      var isDecided = function isDecided(id) {
        return session.decided.has(id);
      };
      if (insertionIDs.some(isDecided) || context.ids.some(isDecided)) {
        return null;
      }
      if (context.ids.length > 0) {
        return context.ids;
      }
      if (
        insertionIDs.some(function (id) {
          return isOwnSuggestionID(dep, id);
        })
      ) {
        return null;
      }
      var gesture = session.gestureID;
      var isGestureDeletion = function isGestureDeletion(node) {
        return (
          gesture !== null &&
          node !== null &&
          $deletionIDs(node).includes(gesture)
        );
      };
      var id =
        gesture !== null &&
        (isGestureDeletion(context.beforeNode) ||
          isGestureDeletion(context.afterNode))
          ? gesture
          : session.pendingID || mintSuggestionID(dep);
      session.pendingID = id;
      session.gestureID = id;
      return [id];
    }

    function $isInsertedTextMovedPastDeletion(leaf, beforeNode) {
      var dep = getSuggestionDependency(require("Lexical").$getEditor());
      var gesture = dep ? dep.init.session.gestureID : null;
      return (
        dep !== undefined &&
        gesture !== null &&
        dep.output.suggesting.peek() &&
        $deletionIDs(leaf).includes(gesture) &&
        !(
          beforeNode !== null &&
          $insertionIDs(beforeNode).some(function (id) {
            return isOwnSuggestionID(dep, id);
          })
        )
      );
    }

    var UNSPLITTABLE_TEXT_POLICY = {
      $onInsertionRemoved: function $onInsertionRemoved() {
        var editor = require("Lexical").$getEditor();
        editor.dispatchCommand(SUGGESTION_REFUSED_COMMAND, {
          command: require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
          reason: "unsplittable-text",
        });
      },
      $takesOutInsertions: function $takesOutInsertions() {
        var dep = getSuggestionDependency(require("Lexical").$getEditor());
        return dep !== undefined && dep.output.suggesting.peek();
      },
    };

    var SuggestedInsertionExtension = defineMarkExtension({
      $getInsertedTextIDs: $getInsertedTextInsertionIDs,
      __unsplittableText: UNSPLITTABLE_TEXT_POLICY,
      name: SUGGESTED_INSERTION_NAME,
      stateKey: SUGGESTED_INSERTION_STATE_KEY,
    });

    var SuggestedDeletionExtension = defineMarkExtension({
      $getInsertedTextIDs: $getInsertedTextDeletionIDs,
      __textChanges: {
        $getDeletedTextIDs: $getDeletedTextDeletionIDs,
        $isInsertedTextMovedPast: $isInsertedTextMovedPastDeletion,
        $revise: $reviseTextChange,
      },
      __unsplittableText: UNSPLITTABLE_TEXT_POLICY,
      name: SUGGESTED_DELETION_NAME,
      stateKey: SUGGESTED_DELETION_STATE_KEY,
    });

    function $collectLeaves(block, points) {
      var leaves = [];
      var offsets = points.map(function () {
        return -1;
      });
      var total = 0;
      var locate = function locate(key, index, atEnd) {
        points.forEach(function (point, i) {
          if (
            point.type === "element" &&
            point.key === key &&
            (point.offset === index || (atEnd && point.offset > index))
          ) {
            offsets[i] = total;
          }
        });
      };
      var _$walk2 = function $walk(element) {
        var key = element.getKey();
        var index = 0;
        var _loop2 = function _loop2() {
          locate(key, index++, false);
          if (require("Lexical").$isElementNode(child) && child.isInline()) {
            _$walk2(child);
            return 1;
          }
          var size = require("Lexical").$isTextNode(child)
            ? child.getTextContentSize()
            : 1;
          if (require("Lexical").$isTextNode(child)) {
            var childKey = child.getKey();
            points.forEach(function (point, i) {
              if (
                point.type === "text" &&
                point.key === childKey &&
                point.offset <= size
              ) {
                offsets[i] = total + point.offset;
              }
            });
          }
          leaves.push({
            node: child,
            opaque:
              require("Lexical").$isElementNode(child) ||
              require("Lexical").$isLineBreakNode(child) ||
              (require("Lexical").$isDecoratorNode(child) && !child.isInline()),
            size: size,
            start: total,
          });
          total += size;
        };
        for (
          var child = element.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          if (_loop2()) continue;
        }
        locate(key, index, true);
      };
      _$walk2(block);
      return {
        leaves: leaves,
        offsets: offsets,
      };
    }

    function leafAt(leaves, offset, isBackward) {
      for (var leaf of leaves) {
        var end = leaf.start + leaf.size;
        if (
          isBackward
            ? leaf.start < offset && offset <= end
            : leaf.start <= offset && offset < end
        ) {
          return leaf;
        }
      }
      return null;
    }

    function characterSize(text, offset, isBackward) {
      var WINDOW = 64;
      var slice = isBackward
        ? text.slice(Math.max(0, offset - WINDOW), offset)
        : text.slice(offset, offset + WINDOW);
      if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
        var size = 0;
        for (var _ref18 of new Intl.Segmenter(undefined, {
          granularity: "grapheme",
        }).segment(slice)) {
          var segment = _ref18.segment;
          size = segment.length;
          if (!isBackward) {
            break;
          }
        }
        return size;
      }
      var code = slice.codePointAt(
        isBackward ? Math.max(0, slice.length - 2) : 0,
      );
      return code !== undefined && code > 0xffff && slice.length > 1 ? 2 : 1;
    }

    function characterClass(character) {
      return /\s/.test(character)
        ? 0
        : /(?:[0-9A-Z_a-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09F4-\u09F9\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71-\u0B77\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BF2\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C78-\u0C7E\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D63\u0D66-\u0D78\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F33\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u17F0-\u17F9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u20D0-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA672\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA827\uA82C\uA830-\uA835\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE6\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDEFA-\uDF27\uDF30-\uDF54\uDF70-\uDF85\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC52-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uDB40[\uDD00-\uDDEF])/.test(
              character,
            )
          ? 1
          : 2;
    }

    function $skipPendingDeletions(leaves, offset, isBackward) {
      var near = offset;
      for (
        var leaf = leafAt(leaves, near, isBackward);
        leaf !== null && !leaf.opaque && $deletionIDs(leaf.node).length > 0;
        leaf = leafAt(leaves, near, isBackward)
      ) {
        near = isBackward ? leaf.start : leaf.start + leaf.size;
      }
      return near;
    }

    function $isUnsplittableText(node) {
      return require("Lexical").$isTextNode(node) && !$splitsIntoOwnClass(node);
    }

    function $isOwnInsertionOnly(dep, node) {
      var insertionIDs = $insertionIDs(node);
      return (
        $deletionIDs(node).length === 0 &&
        insertionIDs.length > 0 &&
        insertionIDs.every(function (id) {
          return isOwnSuggestionID(dep, id);
        })
      );
    }

    function $isTypingIntoUnsplittableText(dep, point) {
      var _$getCaretLeaves = $getCaretLeaves(point),
        before = _$getCaretLeaves[0],
        after = _$getCaretLeaves[1];
      var isInside = before !== null && before === after;
      for (var leaf of isInside ? [before] : [before, after]) {
        if (
          $isUnsplittableText(leaf) &&
          (isInside || (!leaf.isToken() && !leaf.isSegmented())) &&
          !$isOwnInsertionOnly(dep, leaf)
        ) {
          return true;
        }
      }
      return false;
    }

    function $getDeletionRange(leaves, offset, isBackward, granularity) {
      var step = isBackward ? -1 : 1;
      var edge = function edge(leaf) {
        return isBackward ? leaf.start : leaf.start + leaf.size;
      };
      var isPendingDeletion = function isPendingDeletion(leaf) {
        return !leaf.opaque && $deletionIDs(leaf.node).length > 0;
      };
      var near = $skipPendingDeletions(leaves, offset, isBackward);
      var leaf = leafAt(leaves, near, isBackward);
      if (leaf === null) {
        return null;
      }
      var far = near;
      if (granularity === "character") {
        var _leaf = leaf,
          node = _leaf.node;

        far =
          require("Lexical").$isTextNode(node) && !node.isToken()
            ? near +
              step *
                characterSize(
                  node.getTextContent(),
                  near - leaf.start,
                  isBackward,
                )
            : edge(leaf);
      } else {
        var wordClass = null;
        for (; leaf !== null; leaf = leafAt(leaves, far, isBackward)) {
          if (isPendingDeletion(leaf)) {
            far = edge(leaf);
            continue;
          }
          var _leaf2 = leaf,
            _node6 = _leaf2.node;
          if (!require("Lexical").$isTextNode(_node6)) {
            if (
              far === near &&
              (granularity === "word" ||
                !require("Lexical").$isLineBreakNode(_node6))
            ) {
              far = edge(leaf);
            }
            if (
              granularity === "word" ||
              require("Lexical").$isLineBreakNode(_node6)
            ) {
              break;
            }
            continue;
          }
          if (granularity === "lineboundary") {
            far = edge(leaf);
            continue;
          }
          var text = _node6.getTextContent();
          var at = far - leaf.start;
          var size = characterSize(text, at, isBackward);
          var kind = characterClass(
            isBackward ? text.slice(at - size, at) : text.slice(at, at + size),
          );
          if (kind !== 0) {
            if (wordClass !== null && wordClass !== kind) {
              break;
            }
            wordClass = kind;
          } else if (wordClass !== null) {
            break;
          }
          far += step * size;
        }
      }
      return far === near ? null : isBackward ? [far, offset] : [offset, far];
    }

    function $extendSelectionNatively(
      selection,
      leaves,
      offset,
      isBackward,
      granularity,
    ) {
      var rootElement = require("Lexical").$getEditor().getRootElement();
      var domSelection =
        rootElement !== null
          ? require("Lexical").getDOMSelection(
              rootElement.ownerDocument.defaultView,
            )
          : null;
      if (domSelection === null || typeof domSelection.modify !== "function") {
        return false;
      }

      var near = $skipPendingDeletions(leaves, offset, isBackward);
      var leaf = near !== offset ? leafAt(leaves, near, isBackward) : null;
      var extended = selection;
      if (leaf !== null) {
        var node = leaf.node;
        var moved = require("Lexical").$isTextNode(node)
          ? node.select(near - leaf.start, near - leaf.start)
          : isBackward
            ? node.selectNext(0, 0)
            : node.selectPrevious();
        extended = moved;
      } else if (near !== offset) {
        return true;
      }
      extended.modify("extend", isBackward, granularity);
      return true;
    }

    function $deleteAsSuggestion(
      dep,
      isBackward,
      granularity,
      collapseTo,
      replacing,
    ) {
      if (replacing === void 0) {
        replacing = false;
      }
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return "unsupported";
      }
      var initialSelection = selection.clone();
      var $refuse = function $refuse(reason) {
        require("Lexical").$setSelection(initialSelection);
        return reason;
      };
      var block = $getBlock(selection.anchor.getNode());
      if (block === null) {
        return "unsupported";
      }
      var _$collectLeaves = $collectLeaves(block, [
          selection.anchor,
          selection.focus,
        ]),
        leaves = _$collectLeaves.leaves,
        offsets = _$collectLeaves.offsets;
      if (offsets[0] < 0 || offsets[1] < 0) {
        return "block-boundary";
      }
      var from = Math.min(offsets[0], offsets[1]);
      var to = Math.max(offsets[0], offsets[1]);
      if (from === to) {
        if (granularity === null) {
          return null;
        }
        if (
          granularity !== "character" &&
          $extendSelectionNatively(
            selection,
            leaves,
            from,
            isBackward,
            granularity,
          )
        ) {
          var extended = require("Lexical").$getSelection();
          if (!require("Lexical").$isRangeSelection(extended)) {
            return $refuse("unsupported");
          }
          var origin = from;
          var _$collectLeaves2 = $collectLeaves(block, [
            extended.anchor,
            extended.focus,
          ]);
          leaves = _$collectLeaves2.leaves;
          offsets = _$collectLeaves2.offsets;
          if (offsets[0] < 0 || offsets[1] < 0 || offsets[0] === offsets[1]) {
            return $refuse("block-boundary");
          }
          from = Math.min(origin, offsets[0], offsets[1]);
          to = Math.max(origin, offsets[0], offsets[1]);
        } else {
          var range = $getDeletionRange(leaves, from, isBackward, granularity);
          if (range === null) {
            return "block-boundary";
          }
          from = range[0];
          to = range[1];
        }
      }
      var session = dep.init.session;
      var gesture = session.gestureID;
      var isGestureDeletion = function isGestureDeletion(leaf) {
        return (
          gesture !== null &&
          leaf !== null &&
          !leaf.opaque &&
          $deletionIDs(leaf.node).includes(gesture)
        );
      };

      var extendsGesture =
        isGestureDeletion(leafAt(leaves, from, true)) ||
        isGestureDeletion(leafAt(leaves, to, false));
      var steps = [];
      for (var leaf of leaves) {
        var end = leaf.start + leaf.size;
        if (leaf.size === 0 || end <= from || leaf.start >= to) {
          continue;
        }
        if (leaf.opaque) {
          return $refuse("unsupported");
        }
        var node = leaf.node;
        var step = {
          action: "mark",
          from: Math.max(from, leaf.start) - leaf.start,
          leaf: leaf,
          splice: false,
          target: node,
          to: Math.min(to, end) - leaf.start,
        };
        if ($deletionIDs(node).length > 0) {
          step.action = "skip";
          extendsGesture = extendsGesture || isGestureDeletion(leaf);
        } else if (
          $insertionIDs(node).some(function (id) {
            return isOwnSuggestionID(dep, id);
          })
        ) {
          step.action = "remove";
        }
        if ($isUnsplittableText(node)) {
          if (node.isToken()) {
            if (step.action !== "skip") {
              step.from = 0;
              step.to = leaf.size;
            }
          } else if (
            step.action === "remove" &&
            $isOwnInsertionOnly(dep, node)
          ) {
            step.splice = step.from > 0 || step.to < leaf.size;
          } else if (
            replacing ||
            (step.action !== "skip" && (step.from > 0 || step.to < leaf.size))
          ) {
            return $refuse("unsplittable-text");
          }
        }
        steps.push(step);
      }
      var id = null;
      var _loop3 = function _loop3() {
        var leaf = _step.leaf;
        var node = leaf.node;
        if (_step.action === "skip" || _step.splice) {
          return 1;
        }
        if (
          require("Lexical").$isTextNode(node) &&
          (_step.from > 0 || _step.to < leaf.size)
        ) {
          var parts = node.splitText.apply(
            node,
            Array.from(_step.from > 0 ? [_step.from] : []).concat(
              Array.from(_step.to < leaf.size ? [_step.to] : []),
            ),
          );
          $recordSplitPieces(SuggestedDeletionExtension, node, parts);
          _step.target = parts[_step.from > 0 ? 1 : 0];
        }
        if (_step.action === "mark") {
          if (id === null) {
            id =
              extendsGesture && gesture !== null
                ? gesture
                : mintSuggestionID(dep);
          }
          var markID = id;
          require("Lexical").$setState(
            _step.target,
            SuggestedDeletionExtension.__markFlavor.state,
            function (prev) {
              return [].concat(Array.from(prev), [markID]);
            },
          );
        }
      };
      for (var _step of steps) {
        if (_loop3()) continue;
      }

      var atStart = collapseTo === "start";
      var edge = steps[atStart ? 0 : steps.length - 1];
      if (edge !== undefined) {
        var target = edge.target;
        if (require("Lexical").$isTextNode(target)) {
          var offset = atStart ? 0 : target.getTextContentSize();
          if (edge.splice) {
            offset = edge.from;
          } else if (edge.action === "skip") {
            offset = atStart ? edge.from : edge.to;
          }
          target.select(offset, offset);
        } else if (atStart) {
          target.selectPrevious();
        } else {
          target.selectNext(0, 0);
        }
      }
      for (var _step2 of steps) {
        if (_step2.splice && require("Lexical").$isTextNode(_step2.target)) {
          _step2.target.spliceText(_step2.from, _step2.to - _step2.from, "");
        } else if (_step2.action === "remove") {
          _step2.target.remove();
        }
      }
      session.deletedID = id;
      if (id !== null) {
        session.gestureID = id;
      }

      $keepReplacedSelection(require("Lexical").$getEditor());
      return null;
    }

    function $getCaretLeaves(point) {
      var node = point.getNode();
      if (require("Lexical").$isTextNode(node)) {
        return [
          point.offset === 0 ? $getAdjacentLeaf(node, "previous") : node,
          point.offset === node.getTextContentSize()
            ? $getAdjacentLeaf(node, "next")
            : node,
        ];
      }
      var $descend = function $descend(child, toLast) {
        while (require("Lexical").$isElementNode(child) && child.isInline()) {
          var next = toLast ? child.getLastChild() : child.getFirstChild();
          if (next === null) {
            break;
          }
          child = next;
        }
        return child;
      };
      return require("Lexical").$isElementNode(node)
        ? [
            $descend(node.getChildAtIndex(point.offset - 1), true),
            $descend(node.getChildAtIndex(point.offset), false),
          ]
        : [null, null];
    }

    function $isCaretAtSuggestion(id) {
      var selection = require("Lexical").$getSelection();
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        !selection.isCollapsed()
      ) {
        return false;
      }
      var _$getCaretLeaves2 = $getCaretLeaves(selection.anchor),
        before = _$getCaretLeaves2[0],
        after = _$getCaretLeaves2[1];
      return $hasSuggestionID(before, id) || $hasSuggestionID(after, id);
    }

    function $moveCaretPastGestureDeletion(dep) {
      var selection = require("Lexical").$getSelection();
      var gesture = dep.init.session.gestureID;
      if (
        gesture === null ||
        !require("Lexical").$isRangeSelection(selection) ||
        !selection.isCollapsed()
      ) {
        return;
      }
      var _$getCaretLeaves3 = $getCaretLeaves(selection.anchor),
        before = _$getCaretLeaves3[0],
        after = _$getCaretLeaves3[1];
      if (
        before !== null &&
        !before.is(after) &&
        $insertionIDs(before).some(function (id) {
          return isOwnSuggestionID(dep, id);
        })
      ) {
        return;
      }
      var last = null;
      for (
        var leaf = after;
        leaf !== null && $deletionIDs(leaf).includes(gesture);
        leaf = $getAdjacentLeaf(leaf, "next")
      ) {
        last = leaf;
      }
      if (require("Lexical").$isTextNode(last)) {
        var size = last.getTextContentSize();
        last.select(size, size);
      } else if (last !== null) {
        last.selectNext(0, 0);
      }
      if (last !== null) {
        dep.init.session.replacementID = gesture;
      }
    }

    function $removeComposedTabs(base) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }
      var block = $getBlock(selection.anchor.getNode());
      if (block === null) {
        return false;
      }

      var prevNodes = base._nodeMap;
      var removedAny = false;
      var _loop4 = function _loop4() {
          var text = node.getTextContent();
          var prevNode = prevNodes.get(node.getKey());

          var prevText = require("Lexical").$isTextNode(prevNode)
            ? prevNode.__text
            : null;
          if (!text.includes("\t") || prevText === text) {
            return 0;
          }
          if (require("Lexical").$isTabNode(node)) {
            if (prevNode === undefined) {
              node.remove();
              removedAny = true;
            }
            return 0;
          }
          var key = node.getKey();
          var anchor = selection.anchor,
            focus = selection.focus;
          var _ref19 =
              prevText === null
                ? [0, text.length]
                : getInsertedRange(
                    prevText,
                    text,
                    anchor.type === "text" && anchor.key === key
                      ? anchor.offset
                      : -1,
                  ),
            start = _ref19[0],
            end = _ref19[1];
          var next = text.slice(0, start);

          var offsets = [];
          for (var i = start; i < end; i++) {
            offsets[i] = next.length;
            if (text[i] !== "\t") {
              next += text[i];
            }
          }
          if (next.length === end) {
            return 0;
          }
          var shift = end - next.length;
          next += text.slice(end);
          var moved = function moved(offset) {
            return offset <= start
              ? offset
              : offset >= end
                ? offset - shift
                : offsets[offset];
          };
          removedAny = true;
          if (next === "" && prevNode === undefined) {
            node.remove();
            return 0;
          }
          node.setTextContent(next);
          for (var point of [anchor, focus]) {
            if (point.type === "text" && point.key === key) {
              point.set(key, moved(point.offset), "text");
            }
          }
        },
        _ret2;
      for (var node of block.getAllTextNodes()) {
        _ret2 = _loop4();
        if (_ret2 === 0) continue;
      }
      return removedAny;
    }

    function getEventPlainText(event) {
      var data =
        "clipboardData" in event && event.clipboardData
          ? event.clipboardData
          : "dataTransfer" in event && event.dataTransfer
            ? event.dataTransfer
            : null;
      var text = data !== null ? data.getData("text/plain") : "";
      if (text !== "") {
        return text;
      }

      return "data" in event && typeof event.data === "string"
        ? event.data
        : data !== null
          ? ""
          : null;
    }
    function registerSuggestingMode(editor, dep) {
      var _require_Lexical;
      var session = dep.init.session;
      var refuse = function refuse(command, reason) {
        editor.dispatchCommand(SUGGESTION_REFUSED_COMMAND, {
          command: command,
          reason: reason,
        });
        return true;
      };

      var refuseCommand = function refuseCommand(command, reason) {
        return editor.registerCommand(
          command,
          function () {
            return refuse(command, reason);
          },
          require("Lexical").COMMAND_PRIORITY_BEFORE_CRITICAL,
        );
      };
      var $delete = function $delete(
        command,
        isBackward,
        granularity,
        collapseTo,
        replacing,
      ) {
        if (replacing === void 0) {
          replacing = false;
        }
        var reason = $deleteAsSuggestion(
          dep,
          isBackward,
          granularity,
          collapseTo,
          replacing,
        );
        if (reason !== null) {
          refuse(command, reason);
        }
        return reason === null;
      };
      var registerDelete = function registerDelete(command, granularity) {
        return editor.registerCommand(
          command,
          function (isBackward) {
            $delete(
              command,
              isBackward,
              granularity,
              isBackward ? "start" : "end",
            );
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_CRITICAL,
        );
      };

      var $insertPlainText = function $insertPlainText(command, raw) {
        var text = raw.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
        if (text.includes("\n") || (text === "" && raw !== "")) {
          return refuse(command, "multiline");
        }
        if (text === "" || text.includes("\t")) {
          return refuse(command, "unsupported");
        }
        if ($prepareInsertion(command)) {
          var selection = require("Lexical").$getSelection();
          if (require("Lexical").$isRangeSelection(selection)) {
            selection.insertText(text);
          }
        }
        return true;
      };

      var $prepareInsertion = function $prepareInsertion(command) {
        var selection = require("Lexical").$getSelection();
        if (!require("Lexical").$isRangeSelection(selection)) {
          refuse(command, "unsupported");
          return false;
        }

        var replacement = session.replacementID;
        if (
          replacement !== null &&
          (!selection.isCollapsed() || !$isCaretAtSuggestion(replacement))
        ) {
          session.replacementID = null;
        }
        if (!selection.isCollapsed()) {
          if (!$delete(command, false, null, "end", true)) {
            return false;
          }

          session.replacementID = session.deletedID;
          return true;
        }
        if ($isTypingIntoUnsplittableText(dep, selection.anchor)) {
          refuse(command, "unsplittable-text");
          return false;
        }
        var initialSelection = selection.clone();
        var initialReplacement = session.replacementID;
        $moveCaretPastGestureDeletion(dep);
        var caret = require("Lexical").$getSelection();
        if (
          require("Lexical").$isRangeSelection(caret) &&
          $isTypingIntoUnsplittableText(dep, caret.anchor)
        ) {
          require("Lexical").$setSelection(initialSelection);
          session.replacementID = initialReplacement;
          refuse(command, "unsplittable-text");
          return false;
        }
        return true;
      };
      return (_require_Lexical = require("Lexical")).mergeRegister(
        editor.registerUpdateListener(function (_ref20) {
          var editorState = _ref20.editorState;
          session.pendingID = null;
          session.assigned.clear();
          session.decided.clear();

          if (!editor.isComposing()) {
            session.replacementID = null;
            session.compositionBase = null;
          }
          var gesture = session.gestureID;

          if (
            gesture !== null &&
            !editor.isComposing() &&
            !editorState.read(
              function () {
                return $isCaretAtSuggestion(gesture);
              },
              {
                editor: editor,
              },
            )
          ) {
            session.gestureID = null;
          }
        }),

        editor.registerNodeTransform(_require_Lexical.RootNode, function () {
          var base = session.compositionBase;
          if (
            base === null ||
            editor.isComposing() ||
            require("Lexical").$hasUpdateTag(
              require("Lexical").COLLABORATION_TAG,
            ) ||
            require("Lexical").$hasUpdateTag(require("Lexical").HISTORIC_TAG)
          ) {
            return;
          }
          session.compositionBase = null;
          if ($removeComposedTabs(base)) {
            refuse(require("Lexical").COMPOSITION_END_COMMAND, "unsupported");
          }
        }),
        registerDelete(_require_Lexical.DELETE_CHARACTER_COMMAND, "character"),
        registerDelete(_require_Lexical.DELETE_WORD_COMMAND, "word"),
        registerDelete(_require_Lexical.DELETE_LINE_COMMAND, "lineboundary"),
        editor.registerCommand(
          _require_Lexical.REMOVE_TEXT_COMMAND,
          function () {
            $delete(
              require("Lexical").REMOVE_TEXT_COMMAND,
              true,
              null,
              "start",
            );
            return true;
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        editor.registerCommand(
          _require_Lexical.CUT_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (event !== null && "preventDefault" in event) {
              event.preventDefault();
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return refuse(require("Lexical").CUT_COMMAND, "unsupported");
            }
            if (selection.isCollapsed()) {
              return true;
            }

            var data =
              require("LexicalClipboard").$getClipboardDataFromSelection(
                selection,
              );
            if ($delete(require("Lexical").CUT_COMMAND, true, null, "start")) {
              var clipboardData =
                event !== null && "clipboardData" in event
                  ? event.clipboardData
                  : null;
              if (clipboardData) {
                require("LexicalClipboard").setLexicalClipboardDataTransfer(
                  clipboardData,
                  data,
                );
              } else {
                require("LexicalClipboard")
                  .copyToClipboard(editor, null, data)
                  ["catch"](function () {});
              }
            }
            return true;
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        editor.registerCommand(
          _require_Lexical.CONTROLLED_TEXT_INSERTION_COMMAND,
          function (payload) {
            if (typeof payload === "string") {
              if (payload.includes("\t")) {
                return refuse(
                  require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
                  "unsupported",
                );
              }

              return !$prepareInsertion(
                require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
              );
            }

            return $insertPlainText(
              require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
              getEventPlainText(payload) || "",
            );
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        editor.registerCommand(
          _require_Lexical.PASTE_COMMAND,
          function (event) {
            var text = getEventPlainText(event);
            if ("preventDefault" in event) {
              event.preventDefault();
            }
            return text === null
              ? refuse(require("Lexical").PASTE_COMMAND, "unsupported")
              : $insertPlainText(require("Lexical").PASTE_COMMAND, text);
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),
        editor.registerCommand(
          _require_Lexical.COMPOSITION_START_COMMAND,
          function () {
            if (!editor.isComposing()) {
              session.compositionBase = editor.getEditorState();
            }
            var selection = require("Lexical").$getSelection();
            if (
              !$prepareInsertion(
                require("Lexical").COMPOSITION_START_COMMAND,
              ) &&
              require("Lexical").$isRangeSelection(selection)
            ) {
              var _ref21 = selection.isBackward()
                  ? selection.anchor
                  : selection.focus,
                key = _ref21.key,
                offset = _ref21.offset,
                type = _ref21.type;
              var caret = selection.clone();
              caret.anchor.set(key, offset, type);
              caret.focus.set(key, offset, type);
              require("Lexical").$setSelection(caret);
              $keepReplacedSelection(editor);
            }
            return false;
          },
          _require_Lexical.COMMAND_PRIORITY_CRITICAL,
        ),

        editor.registerCommand(
          _require_Lexical.DROP_COMMAND,
          function (event) {
            event.preventDefault();
            return refuse(require("Lexical").DROP_COMMAND, "unsupported");
          },
          _require_Lexical.COMMAND_PRIORITY_BEFORE_CRITICAL,
        ),

        editor.registerCommand(
          _require_Lexical.BEFORE_INPUT_COMMAND,
          function (event) {
            if (
              (event.inputType === "insertText" ||
                event.inputType === "insertTranspose") &&
              typeof event.data === "string" &&
              event.data.includes("\t")
            ) {
              event.preventDefault();
              return refuse(
                require("Lexical").BEFORE_INPUT_COMMAND,
                "unsupported",
              );
            }
            return false;
          },
          _require_Lexical.COMMAND_PRIORITY_BEFORE_CRITICAL,
        ),
        refuseCommand(
          _require_Lexical.INSERT_PARAGRAPH_COMMAND,
          "block-boundary",
        ),
        refuseCommand(
          _require_Lexical.INSERT_LINE_BREAK_COMMAND,
          "unsupported",
        ),
        refuseCommand(_require_Lexical.INSERT_TAB_COMMAND, "unsupported"),
        refuseCommand(_require_Lexical.FORMAT_TEXT_COMMAND, "formatting"),
        refuseCommand(_require_Lexical.FORMAT_ELEMENT_COMMAND, "formatting"),
        refuseCommand(_require_Lexical.INDENT_CONTENT_COMMAND, "formatting"),
        refuseCommand(_require_Lexical.OUTDENT_CONTENT_COMMAND, "formatting"),
        function () {
          session.compositionBase = null;
          session.gestureID = null;
          session.pendingID = null;
          session.replacementID = null;
          session.assigned.clear();
          session.decided.clear();
        },
      );
    }

    var isExportingPreviewHTML = false;
    function $isLeaf(node) {
      return !require("Lexical").$isElementNode(node);
    }

    function $holdsSuggestion(node, deep) {
      if (!require("Lexical").$isElementNode(node)) {
        return $insertionIDs(node).length > 0 || $deletionIDs(node).length > 0;
      }
      if (deep) {
        for (
          var child = node.getFirstChild();
          child !== null;
          child = child.getNextSibling()
        ) {
          if ($holdsSuggestion(child, deep)) {
            return true;
          }
        }
      }
      return false;
    }

    function $hasSuggestions(selection) {
      if (selection === null) {
        return false;
      }
      var deep = !require("Lexical").$isRangeSelection(selection);
      return selection.getNodes().some(function (node) {
        return $holdsSuggestion(node, deep);
      });
    }

    function $exportPreview(mimeType, selection, $next) {
      if (!$hasSuggestions(selection)) {
        return $next();
      }
      if (mimeType === "text/plain") {
        return $getProjectedTextContent(selection, acceptAll);
      }
      if (mimeType === "text/html") {
        isExportingPreviewHTML = true;
        try {
          return $next();
        } finally {
          isExportingPreviewHTML = false;
        }
      }
      var content = $next();
      if (content === null) {
        return null;
      }
      var data = JSON.parse(content);
      return JSON.stringify(
        babelHelpers["extends"]({}, data, {
          nodes: projectSerializedNodes(data.nodes, acceptAll),
        }),
      );
    }

    function createSuggestionDependencies() {
      return [
        SuggestedInsertionExtension,
        SuggestedDeletionExtension,
        require("Lexical").configExtension(
          require("LexicalHtml").DOMRenderExtension,
          {
            overrides: [
              require("LexicalHtml").domOverride([$isLeaf], {
                $exportDOM: function $exportDOM(node, $next) {
                  if (!isExportingPreviewHTML) {
                    return $next();
                  }
                  if ($deletionIDs(node).length > 0) {
                    return {
                      element: null,
                    };
                  }

                  var output = $next();
                  var _after = output.after;
                  return babelHelpers["extends"]({}, output, {
                    after: function after(generated) {
                      var element = _after
                        ? _after.call(node, generated)
                        : generated;
                      var target = element || generated;
                      if (require("Lexical").isHTMLElement(target)) {
                        target.removeAttribute(
                          SuggestedInsertionExtension.attribute,
                        );
                        target.removeAttribute(
                          SuggestedDeletionExtension.attribute,
                        );
                      }
                      return element;
                    },
                  });
                },
              }),
            ],
          },
        ),
        require("Lexical").configExtension(
          require("LexicalClipboard").GetClipboardDataExtension,
          {
            $exportMimeType: {
              "application/x-lexical-editor": [
                function (selection, $next) {
                  return $exportPreview(
                    "application/x-lexical-editor",
                    selection,
                    $next,
                  );
                },
              ],
              "text/html": [
                function (selection, $next) {
                  return $exportPreview("text/html", selection, $next);
                },
              ],
              "text/plain": [
                function (selection, $next) {
                  return $exportPreview("text/plain", selection, $next);
                },
              ],
            },
          },
        ),
      ];
    }

    var SuggestionExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        author: "",
        createSuggestionID: createRandomSuggestionID,
        isOwnSuggestion: null,
        suggesting: false,
      },
      dependencies: createSuggestionDependencies(),
      init: function init() {
        return {
          session: {
            assigned: new Set(),
            compositionBase: null,
            decided: new Set(),
            deletedID: null,
            gestureID: null,
            minted: new Set(),
            pendingID: null,
            replacementID: null,
          },
        };
      },
      name: SUGGESTION_NAME,
      register: function register(editor, _config, state) {
        var _state$getOutput2 = state.getOutput(),
          author = _state$getOutput2.author,
          suggesting = _state$getOutput2.suggesting;
        var _state$getInitResult2 = state.getInitResult(),
          session = _state$getInitResult2.session;
        var lastAuthor = author.peek();
        return require("Lexical").mergeRegister(
          require("LexicalExtensionSignals").effect(function () {
            if (author.value !== lastAuthor) {
              lastAuthor = author.value;
              session.minted.clear();
              session.gestureID = null;
            }
          }),
          require("LexicalExtensionSignals").effect(function () {
            var dep = suggesting.value
              ? getSuggestionDependency(editor)
              : undefined;
            if (dep) {
              return registerSuggestingMode(editor, dep);
            }
          }),
        );
      },
    };

    function $startDecision(ids) {
      var list = Array.from(new Set(ids));
      var dep = getSuggestionDependency(require("Lexical").$getEditor());
      if (dep && dep.output.suggesting.peek()) {
        for (var id of list) {
          dep.init.session.decided.add(id);
        }
      }
      return list;
    }

    function $acceptSuggestions(ids) {
      var list = $startDecision(ids);
      var found = false;
      for (var id of list) {
        found =
          found || $getMarkIDNodes(SuggestedInsertionExtension, id).length > 0;
        $removeMarkID(SuggestedInsertionExtension, id);
      }
      for (var _id4 of list) {
        var spared = false;
        for (var node of $getMarkIDNodes(SuggestedDeletionExtension, _id4)) {
          found = true;
          if ($insertionIDs(node).length > 0) {
            spared = true;
          } else {
            node.remove();
          }
        }
        if (spared) {
          $removeMarkID(SuggestedDeletionExtension, _id4);
        }
      }
      return found;
    }

    function $rejectSuggestions(ids) {
      var found = false;
      for (var id of $startDecision(ids)) {
        for (var node of $getMarkIDNodes(SuggestedInsertionExtension, id)) {
          found = true;
          node.remove();
        }
        found =
          found || $getMarkIDNodes(SuggestedDeletionExtension, id).length > 0;
        $removeMarkID(SuggestedDeletionExtension, id);
      }
      return found;
    }

    function $acceptSuggestion(id) {
      return $acceptSuggestions([id]);
    }

    function $rejectSuggestion(id) {
      return $rejectSuggestions([id]);
    }

    function acceptNone() {
      return false;
    }
    function acceptAll() {
      return true;
    }
    function acceptIDs(ids) {
      if (ids === undefined) {
        return acceptAll;
      }
      var accepted = new Set(ids);
      return function (id) {
        return accepted.has(id);
      };
    }

    function isLeftOut(insertionIDs, deletionIDs, isAccepted) {
      return (
        insertionIDs.some(function (id) {
          return !isAccepted(id);
        }) || deletionIDs.some(isAccepted)
      );
    }
    function $isLeftOut(node, isAccepted) {
      return isLeftOut($insertionIDs(node), $deletionIDs(node), isAccepted);
    }

    function $getProjectedText(node, isAccepted) {
      if (!require("Lexical").$isElementNode(node)) {
        return $isLeftOut(node, isAccepted)
          ? {
              changed: true,
              text: "",
            }
          : {
              changed: false,
              text: node.getTextContent(),
            };
      }
      var changed = false;
      var text = "";
      for (
        var child = node.getFirstChild();
        child !== null;
        child = child.getNextSibling()
      ) {
        var projected = $getProjectedText(child, isAccepted);
        changed = changed || projected.changed;
        text += projected.text;
        if (
          require("Lexical").$isElementNode(child) &&
          !child.isInline() &&
          child.getNextSibling() !== null
        ) {
          text += "\n\n";
        }
      }
      return changed
        ? {
            changed: changed,
            text: text,
          }
        : {
            changed: changed,
            text: node.getTextContent(),
          };
    }
    function $getProjectedTextContent(selection, isAccepted) {
      if (!selection) {
        return $getProjectedText(require("Lexical").$getRoot(), isAccepted)
          .text;
      }
      var nodes = selection.getNodes();
      if (!require("Lexical").$isRangeSelection(selection)) {
        var keys = new Set(
          nodes.map(function (node) {
            return node.getKey();
          }),
        );
        var changed = false;
        var _text = "";

        var tableKey = selection.tableKey;
        var isOfTable = function isOfTable(node) {
          return node !== null && node.getParentKeys()[0] === tableKey;
        };
        var isCell = function isCell(node) {
          return isOfTable(node.getParent());
        };
        var cells = typeof tableKey === "string" ? nodes.filter(isCell) : [];
        var rowsWithCells = new Set(
          cells.map(function (cell) {
            return cell.getParentKeys()[0];
          }),
        );
        var cellIndex = 0;
        for (var node of nodes) {
          if (typeof tableKey === "string") {
            if (isCell(node)) {
              var next = cells[++cellIndex];
              var _projected = $getProjectedText(node, isAccepted);
              changed = changed || _projected.changed;
              _text +=
                _projected.text +
                (next === undefined || !next.getParent().is(node.getParent())
                  ? "\n"
                  : "\t");
            } else if (isOfTable(node) && !rowsWithCells.has(node.getKey())) {
              _text += "\n";
            }
            continue;
          }
          if (
            node.getParentKeys().some(function (key) {
              return keys.has(key);
            })
          ) {
            continue;
          }
          var projected = $getProjectedText(node, isAccepted);
          changed = changed || projected.changed;
          _text += projected.text;
        }
        return changed ? _text : selection.getTextContent();
      }
      if (
        !nodes.some(function (node) {
          return (
            !require("Lexical").$isElementNode(node) &&
            $isLeftOut(node, isAccepted)
          );
        })
      ) {
        return selection.getTextContent();
      }

      var _ref22 = selection.isBackward()
          ? [selection.focus, selection.anchor]
          : [selection.anchor, selection.focus],
        start = _ref22[0],
        end = _ref22[1];
      var text = "";
      var prevWasElement = true;
      for (var _node7 of nodes) {
        if (require("Lexical").$isElementNode(_node7)) {
          if (_node7.isInline()) {
            prevWasElement = false;
            continue;
          }
          if (!prevWasElement) {
            text += "\n";
          }
          var slotText = "";
          for (var name of require("Lexical").$getSlotNames(_node7)) {
            var slot = require("Lexical").$getSlot(_node7, name);
            if (slot !== null) {
              slotText += $getProjectedText(slot, isAccepted).text;
            }
          }
          text += slotText;
          prevWasElement =
            slotText === "" && !$isLeftEmpty(_node7, isAccepted, nodes);
          continue;
        }
        if ($isLeftOut(_node7, isAccepted)) {
          continue;
        }
        prevWasElement = false;
        var content = _node7.getTextContent();
        if (require("Lexical").$isTextNode(_node7)) {
          var key = _node7.getKey();
          content = content.slice(
            start.type === "text" && start.key === key ? start.offset : 0,
            end.type === "text" && end.key === key
              ? end.offset
              : content.length,
          );
        }
        text += content;
      }
      return text;
    }

    function $isLeftEmpty(element, isAccepted, nodes) {
      return !nodes.some(function (node) {
        return (
          !require("Lexical").$isElementNode(node) &&
          !$isLeftOut(node, isAccepted) &&
          element.is($getBlock(node))
        );
      });
    }

    function $getAcceptedTextContent(selection) {
      return $getProjectedTextContent(selection, acceptNone);
    }

    function $getSuggestionPreviewTextContent(ids, selection) {
      return $getProjectedTextContent(selection, acceptIDs(ids));
    }
    function getSerializedIDs(state, key) {
      var value = state !== undefined ? state[key] : undefined;
      return Array.isArray(value)
        ? value.filter(function (id) {
            return typeof id === "string";
          })
        : [];
    }

    function canMergeSerializedText(a, b) {
      var isPlainText = function isPlainText(node) {
        return (
          node.type === "text" &&
          typeof node.text === "string" &&
          (node.mode === undefined || node.mode === "normal") &&
          (typeof node.detail !== "number" || (node.detail & 2) === 0)
        );
      };
      var rest = function rest(node) {
        return JSON.stringify(
          Object.keys(node)
            .filter(function (key) {
              return key !== "text";
            })
            .sort()
            .map(function (key) {
              return [key, node[key]];
            }),
        );
      };
      var left = a;
      var right = b;
      return (
        isPlainText(left) && isPlainText(right) && rest(left) === rest(right)
      );
    }

    function projectSerializedNodes(nodes, isAccepted) {
      var projected = [];
      for (var node of nodes) {
        var next = projectSerializedNode(node, isAccepted);
        var last = projected[projected.length - 1];
        if (next === null) {
          continue;
        }
        if (last !== undefined && canMergeSerializedText(last, next)) {
          var merged = last;
          merged.text += next.text;
        } else {
          projected.push(next);
        }
      }
      return projected;
    }

    function projectSerializedNode(node, isAccepted) {
      var state = node.$;
      if (
        isLeftOut(
          getSerializedIDs(state, SUGGESTED_INSERTION_STATE_KEY),
          getSerializedIDs(state, SUGGESTED_DELETION_STATE_KEY),
          isAccepted,
        )
      ) {
        return null;
      }
      var out = babelHelpers["extends"]({}, node);

      if (state !== undefined) {
        var _insertion = state[SUGGESTED_INSERTION_STATE_KEY],
          _deletion = state[SUGGESTED_DELETION_STATE_KEY],
          rest = babelHelpers.objectWithoutPropertiesLoose(
            state,
            [SUGGESTED_INSERTION_STATE_KEY, SUGGESTED_DELETION_STATE_KEY].map(
              _toPropertyKey,
            ),
          );
        if (Object.keys(rest).length > 0) {
          out.$ = rest;
        } else {
          delete out.$;
        }
      }
      var children = node.children,
        slots = node.$slots;
      if (Array.isArray(children)) {
        out.children = projectSerializedNodes(children, isAccepted);
      }
      if (slots !== undefined && slots !== null) {
        var projected = {};
        for (var name of Object.keys(slots)) {
          projected[name] =
            projectSerializedNode(slots[name], isAccepted) || slots[name];
        }
        out.$slots = projected;
      }
      return out;
    }
    function projectSerializedEditorState(serialized, isAccepted) {
      return babelHelpers["extends"]({}, serialized, {
        root:
          projectSerializedNode(serialized.root, isAccepted) || serialized.root,
      });
    }

    function getAcceptedJSON(serialized) {
      return projectSerializedEditorState(serialized, acceptNone);
    }

    function getSuggestionPreviewJSON(serialized, ids) {
      return projectSerializedEditorState(serialized, acceptIDs(ids));
    }

    function $getActiveEditorState() {
      return (
        require("Lexical").INTERNAL_getActiveEditorState() ||
        require("Lexical").$getEditor().getEditorState()
      );
    }

    function $exportAcceptedJSON() {
      return getAcceptedJSON($getActiveEditorState().toJSON());
    }

    function $exportSuggestionPreviewJSON(ids) {
      return getSuggestionPreviewJSON($getActiveEditorState().toJSON(), ids);
    }

    var SUGGESTION_MARKUP_NAME = "@lexical/mark/SuggestionMarkup";

    var KIND_ATTRIBUTE = "data-lexical-suggestion";

    var SELECT_NEXT_SUGGESTION_COMMAND = _require_Lexical.createCommand(
      "SELECT_NEXT_SUGGESTION_COMMAND",
    );

    var SELECT_PREVIOUS_SUGGESTION_COMMAND = _require_Lexical.createCommand(
      "SELECT_PREVIOUS_SUGGESTION_COMMAND",
    );
    var NO_IDS = [];

    function $getShownIDs(flavor, node, editor) {
      var ids = require("Lexical").$getState(node, flavor.__markFlavor.state);
      if (ids.length === 0) {
        return ids;
      }
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          flavor.name,
        );
      if (!dep || dep.output.disabled.peek()) {
        return NO_IDS;
      }
      var isShown = dep.output.isMarkIDShown.peek();
      return ids.filter(function (id) {
        return isShown(id);
      });
    }
    function $getShownSuggestionIDs(node, editor) {
      return {
        deletion: $getShownIDs(SuggestedDeletionExtension, node, editor),
        insertion: $getShownIDs(SuggestedInsertionExtension, node, editor),
      };
    }

    function getRenderedKind(ids) {
      return ids.deletion.length > 0
        ? "deletion"
        : ids.insertion.length > 0
          ? "insertion"
          : null;
    }
    function setOrRemoveAttribute(dom, name, value) {
      if (value === null) {
        dom.removeAttribute(name);
      } else {
        dom.setAttribute(name, value);
      }
    }

    var exportDepth = 0;

    var wrappers;
    function isWrapper(element) {
      return wrappers !== undefined && wrappers.has(element);
    }

    function getWrapper(dom) {
      if (wrappers !== undefined) {
        for (var element of Array.from(dom.querySelectorAll("del, ins"))) {
          if (isWrapper(element)) {
            return element;
          }
        }
      }
      return null;
    }

    var wrappedSlotClasses;

    function createWrappedTextSlot(slot) {
      var Base = slot.constructor;
      if (wrappedSlotClasses === undefined) {
        wrappedSlotClasses = new WeakMap();
      }
      var WrappedTextSlot = wrappedSlotClasses.get(Base);
      if (WrappedTextSlot === undefined) {
        var SlotClass = (function (_Base) {
          function _class() {
            return _Base.apply(this, arguments) || this;
          }
          babelHelpers.inheritsLoose(_class, _Base);
          var _proto2 = _class.prototype;
          _proto2.withAfter = function withAfter(after) {
            return new SlotClass(this.element, this.before, after);
          };
          _proto2.withBefore = function withBefore(before) {
            return new SlotClass(this.element, before, this.after);
          };
          _proto2.withElement = function withElement(element) {
            return new SlotClass(element, this.before, this.after);
          };
          _proto2.getFirstChild = function getFirstChild() {
            var first = _Base.prototype.getFirstChild.call(this);
            return require("Lexical").isHTMLElement(first) && isWrapper(first)
              ? first.firstChild
              : first;
          };
          _proto2.insertChild = function insertChild(dom) {
            var first = _Base.prototype.getFirstChild.call(this);
            if (require("Lexical").isHTMLElement(first) && isWrapper(first)) {
              first.appendChild(dom);
              return this;
            }
            return _Base.prototype.insertChild.call(this, dom);
          };
          return _class;
        })(Base);

        WrappedTextSlot = SlotClass;
        wrappedSlotClasses.set(Base, WrappedTextSlot);
      }
      return new WrappedTextSlot(slot.element, slot.before, slot.after);
    }

    function $wrapText(node, dom, tagName, editor) {
      var slot = require("Lexical").$getDOMSlot(node, dom, editor);
      var first = slot.getFirstChild();
      for (
        var depth = 0;
        depth < 4 &&
        require("Lexical").isHTMLElement(first) &&
        !isWrapper(first);
        depth++
      ) {
        slot = require("Lexical").$getDOMSlot(node, first, editor);
        first = slot.getFirstChild();
      }
      var wrapper = dom.ownerDocument.createElement(tagName);
      if (first === null || first.parentNode === null) {
        slot.insertChild(wrapper);
      } else {
        var parent = first.parentNode;
        parent.insertBefore(wrapper, first);

        for (
          var text = first;
          text !== null && text.nodeType === 3 && text !== slot.before;
          text = wrapper.nextSibling
        ) {
          wrapper.appendChild(text);
        }
      }
      if (wrappers === undefined) {
        wrappers = new WeakSet();
      }
      wrappers.add(wrapper);
    }
    function $decorateSuggestionLeaf(node, dom, editor) {
      var ids = $getShownSuggestionIDs(node, editor);
      var kind = getRenderedKind(ids);
      var prevKind = dom.getAttribute(KIND_ATTRIBUTE);
      if (kind === null && prevKind === null) {
        return;
      }
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          SUGGESTION_MARKUP_NAME,
        );
      var describe = dep ? dep.output.describe.peek() : null;
      var details = dep ? dep.output.details.peek() : null;
      var description = null;
      var detailsID = null;
      if (kind !== null) {
        if (describe !== null) {
          var parts = [];
          for (var _ref24 of [
            ["deletion", ids.deletion],
            ["insertion", ids.insertion],
          ]) {
            var partKind = _ref24[0];
            var partIDs = _ref24[1];
            var part = partIDs.length > 0 ? describe(partKind, partIDs) : null;
            if (part) {
              parts.push(part);
            }
          }
          description = parts.length > 0 ? parts.join("; ") : null;
        }
        if (details !== null) {
          detailsID =
            details(
              [].concat(
                Array.from(ids.deletion),
                Array.from(
                  ids.insertion.filter(function (id) {
                    return !ids.deletion.includes(id);
                  }),
                ),
              ),
            ) || null;
        }
      }
      setOrRemoveAttribute(dom, KIND_ATTRIBUTE, kind);

      var described = getWrapper(dom) || dom;
      if (described !== dom) {
        dom.removeAttribute("aria-description");
        dom.removeAttribute("aria-details");
      }
      setOrRemoveAttribute(described, "aria-description", description);
      setOrRemoveAttribute(described, "aria-details", detailsID);
      if (kind === "deletion") {
        dom.setAttribute("spellcheck", "false");
      } else if (
        prevKind === "deletion" &&
        !(require("Lexical").$isTextNode(node) && node.hasFormat("code"))
      ) {
        dom.removeAttribute("spellcheck");
      }
    }

    function $isSuggestionLeaf(node) {
      return (
        !require("Lexical").$isElementNode(node) &&
        !require("Lexical").$isLineBreakNode(node)
      );
    }

    function createSuggestionMarkupDependencies() {
      return [
        SuggestedInsertionExtension,
        SuggestedDeletionExtension,
        require("Lexical").configExtension(
          require("LexicalHtml").DOMRenderExtension,
          {
            overrides: [
              require("LexicalHtml").domOverride(
                [require("Lexical").$isTextNode],
                {
                  $createDOM: function $createDOM(node, $next, editor) {
                    var dom = $next();
                    if (exportDepth > 0) {
                      return dom;
                    }
                    var kind = getRenderedKind(
                      $getShownSuggestionIDs(node, editor),
                    );
                    if (kind === null) {
                      return dom;
                    }
                    $wrapText(
                      node,
                      dom,
                      kind === "deletion" ? "del" : "ins",
                      editor,
                    );
                    dom.setAttribute(KIND_ATTRIBUTE, kind);
                    return dom;
                  },

                  $exportDOM: function $exportDOM(_node, $next) {
                    exportDepth++;
                    try {
                      return $next();
                    } finally {
                      exportDepth--;
                    }
                  },

                  $getDOMSlot: function $getDOMSlot(_node, _dom, $next) {
                    var slot = $next();
                    return exportDepth > 0 ? slot : createWrappedTextSlot(slot);
                  },

                  $updateDOM: function $updateDOM(
                    nextNode,
                    _prevNode,
                    dom,
                    $next,
                    editor,
                  ) {
                    var kind = getRenderedKind(
                      $getShownSuggestionIDs(nextNode, editor),
                    );
                    if (kind !== dom.getAttribute(KIND_ATTRIBUTE) || $next()) {
                      return true;
                    }
                    if (kind !== null && getWrapper(dom) === null) {
                      $wrapText(
                        nextNode,
                        dom,
                        kind === "deletion" ? "del" : "ins",
                        editor,
                      );
                    }
                    return false;
                  },
                },
              ),
              require("LexicalHtml").domOverride([$isSuggestionLeaf], {
                $decorateDOM: function $decorateDOM(
                  node,
                  _prevNode,
                  dom,
                  editor,
                ) {
                  return $decorateSuggestionLeaf(node, dom, editor);
                },
              }),
            ],
          },
        ),
      ];
    }

    var SuggestionMarkupExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        describe: null,
        details: null,
      },
      dependencies: createSuggestionMarkupDependencies(),
      name: SUGGESTION_MARKUP_NAME,
      register: function register(editor, _config, state) {
        var _state$getOutput3 = state.getOutput(),
          describe = _state$getOutput3.describe,
          details = _state$getOutput3.details;
        var insertion = state.getDependency(SuggestedInsertionExtension);
        var deletion = state.getDependency(SuggestedDeletionExtension);
        return require("Lexical").mergeRegister(
          registerMarkIDShownRerender(
            editor,
            require("LexicalExtensionSignals").computed(function () {
              return [describe.value, details.value];
            }),
            function () {
              return (
                insertion.output.markIDNodeKeys.peek().size > 0 ||
                deletion.output.markIDNodeKeys.peek().size > 0
              );
            },
          ),
          editor.registerCommand(
            SELECT_NEXT_SUGGESTION_COMMAND,
            function () {
              return $selectAdjacentSuggestion(false);
            },
            require("Lexical").COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            SELECT_PREVIOUS_SUGGESTION_COMMAND,
            function () {
              return $selectAdjacentSuggestion(true);
            },
            require("Lexical").COMMAND_PRIORITY_EDITOR,
          ),
        );
      },
    };

    function $layoutSuggestions(
      editor,
      scope,

      first,
      last,
    ) {
      if (first === void 0) {
        first = null;
      }
      if (last === void 0) {
        last = null;
      }
      var layout = {
        elementOffsets: new Map(),
        leafOffsets: new Map(),
        leaves: [],
      };
      var offset = 0;
      var _$walk3 = function $walk(element, block) {
        var offsets = [];
        var isScope = element === scope;
        var start = isScope && first !== null ? first : element.getFirstChild();
        if (isScope && first !== null) {
          offsets.length = first.getIndexWithinParent();
          offsets.fill(offset);
        }
        for (
          var child = start;
          child !== null;
          child =
            isScope && last !== null && child.is(last)
              ? null
              : child.getNextSibling()
        ) {
          offsets.push(offset);
          if (require("Lexical").$isElementNode(child)) {
            if (child.isInline()) {
              _$walk3(child, block);
            } else {
              offset++;
              _$walk3(child, child.getKey());
              offset++;
            }
            continue;
          }
          var size = require("Lexical").$isTextNode(child)
            ? child.getTextContentSize()
            : 1;
          var ids = $getShownSuggestionIDs(child, editor);
          layout.leafOffsets.set(child.getKey(), offset);
          layout.leaves.push({
            block: block,
            deletion: ids.deletion,
            end: offset + size,
            insertion: ids.insertion,
            node: child,
            start: offset,
          });
          offset += size;
        }
        offsets.push(offset);
        layout.elementOffsets.set(element.getKey(), offsets);
      };
      _$walk3(scope, scope.getKey());
      return layout;
    }
    function getPointOffset(layout, point) {
      if (point.type === "text") {
        var start = layout.leafOffsets.get(point.key);
        return start === undefined ? null : start + point.offset;
      }
      var offsets = layout.elementOffsets.get(point.key);
      return offsets === undefined
        ? null
        : offsets[Math.min(point.offset, offsets.length - 1)];
    }

    function collectRuns(leaves) {
      var runs = [];
      var open = new Map();
      var block = null;
      var _loop5 = function _loop5(leaf) {
        var ids = [].concat(
          Array.from(leaf.deletion),
          Array.from(
            leaf.insertion.filter(function (id) {
              return !leaf.deletion.includes(id);
            }),
          ),
        );
        if (ids.length === 0 && leaf.start === leaf.end) {
          return 1;
        }
        if (leaf.block !== block) {
          block = leaf.block;
          open = new Map();
        }
        var next = new Map();
        for (var id of ids) {
          var run = open.get(id);
          if (run === undefined) {
            run = {
              end: leaf.end,
              id: id,
              leaves: [],
              start: leaf.start,
            };
            runs.push(run);
          }
          run.leaves.push(leaf);
          run.end = leaf.end;
          next.set(id, run);
        }
        open = next;
      };
      for (var leaf of leaves) {
        if (_loop5(leaf)) continue;
      }
      return runs.sort(function (a, b) {
        return a.start - b.start || b.end - a.end;
      });
    }
    function getSuggestionInfo(run) {
      var text = "";
      var deletedText = "";
      var insertedText = "";
      var isDeletion = false;
      var isInsertion = false;
      for (var leaf of run.leaves) {
        var content = leaf.node.getTextContent();
        text += content;
        if (leaf.deletion.includes(run.id)) {
          isDeletion = true;
          deletedText += content;
        }
        if (leaf.insertion.includes(run.id)) {
          isInsertion = true;
          insertedText += content;
        }
      }
      var kinds = [];
      if (isDeletion) {
        kinds.push("deletion");
      }
      if (isInsertion) {
        kinds.push("insertion");
      }
      return {
        deletedText: deletedText,
        id: run.id,
        insertedText: insertedText,
        kinds: kinds,
        text: text,
      };
    }
    function getSuggestionAtSelection(runs) {
      var suggestions = runs.map(getSuggestionInfo);
      var leaves = Array.from(
        new Set(
          runs.flatMap(function (run) {
            return run.leaves;
          }),
        ),
      ).sort(function (a, b) {
        return a.start - b.start;
      });
      var kinds = ["deletion", "insertion"].filter(function (kind) {
        return suggestions.some(function (suggestion) {
          return suggestion.kinds.includes(kind);
        });
      });
      return {
        ids: Array.from(
          new Set(
            suggestions.map(function (suggestion) {
              return suggestion.id;
            }),
          ),
        ),
        kinds: kinds,
        suggestions: suggestions,
        text: leaves
          .map(function (leaf) {
            return leaf.node.getTextContent();
          })
          .join(""),
      };
    }

    function $getSuggestionAtSelection() {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return null;
      }
      var anchorBlock = $getBlock(selection.anchor.getNode());
      var layout;
      if (
        anchorBlock !== null &&
        anchorBlock.is($getBlock(selection.focus.getNode()))
      ) {
        layout = $layoutSuggestions(
          require("Lexical").$getEditor(),
          anchorBlock,
        );
      } else {
        var root = require("Lexical").$getRoot();
        var tops = [selection.anchor, selection.focus].map(function (point) {
          var node = point.getNode();
          return node.is(root)
            ? root.getChildAtIndex(
                Math.min(point.offset, root.getChildrenSize() - 1),
              )
            : node.getTopLevelElement();
        });
        var _ref25 =
            tops[0] !== null &&
            tops[1] !== null &&
            tops[0].getIndexWithinParent() > tops[1].getIndexWithinParent()
              ? [tops[1], tops[0]]
              : tops,
          first = _ref25[0],
          last = _ref25[1];
        layout = $layoutSuggestions(
          require("Lexical").$getEditor(),
          root,
          first,
          last,
        );
      }
      var anchor = getPointOffset(layout, selection.anchor);
      var focus = getPointOffset(layout, selection.focus);
      if (anchor === null || focus === null) {
        return null;
      }
      var start = Math.min(anchor, focus);
      var end = Math.max(anchor, focus);
      var runs = collectRuns(layout.leaves);
      var found;
      if (start === end) {
        found = runs.filter(function (run) {
          return run.start <= start && start <= run.end;
        });
      } else {
        found = runs.filter(function (run) {
          return run.start === start && run.end === end;
        });
        if (found.length === 0) {
          found = runs.filter(function (run) {
            return run.start < end && run.end > start;
          });
        }
      }
      return found.length > 0 ? getSuggestionAtSelection(found) : null;
    }

    function $setPointAtLeaf(point, node, after) {
      if (require("Lexical").$isTextNode(node)) {
        point.set(node.getKey(), after ? node.getTextContentSize() : 0, "text");
      } else {
        point.set(
          node.getParentOrThrow().getKey(),
          node.getIndexWithinParent() + (after ? 1 : 0),
          "element",
        );
      }
    }

    function $selectAdjacentSuggestion(isBackward) {
      var layout = $layoutSuggestions(
        require("Lexical").$getEditor(),
        require("Lexical").$getRoot(),
      );
      var stops = [];
      for (var run of collectRuns(layout.leaves)) {
        var last = stops[stops.length - 1];
        if (!last || last.start !== run.start || last.end !== run.end) {
          stops.push(run);
        }
      }
      if (stops.length === 0) {
        return false;
      }
      var selection = require("Lexical").$getSelection();
      var start = null;
      var end = null;
      if (require("Lexical").$isRangeSelection(selection)) {
        var anchor = getPointOffset(layout, selection.anchor);
        var focus = getPointOffset(layout, selection.focus);
        if (anchor !== null && focus !== null) {
          start = Math.min(anchor, focus);
          end = Math.max(anchor, focus);
        }
      }
      var target;
      if (start === null || end === null) {
        target = stops[isBackward ? stops.length - 1 : 0];
      } else {
        var index = stops.findIndex(function (stop) {
          return stop.start === start && stop.end === end;
        });
        if (index >= 0) {
          target = stops[index + (isBackward ? -1 : 1)];
        } else if (isBackward) {
          var limit = end;
          for (var stop of stops) {
            if (stop.start < limit) {
              target = stop;
            }
          }
        } else {
          target = stops.find(function (stop) {
            return stop.start >= start;
          });
        }
      }
      if (target === undefined) {
        return false;
      }
      var range = require("Lexical").$createRangeSelection();
      $setPointAtLeaf(range.anchor, target.leaves[0].node, false);
      $setPointAtLeaf(
        range.focus,
        target.leaves[target.leaves.length - 1].node,
        true,
      );
      require("Lexical").$setSelection(range);
      return true;
    }
    function getSuggestionAtSelectionKey(suggestion) {
      return suggestion === null
        ? ""
        : suggestion.suggestions
            .map(function (_ref26) {
              var id = _ref26.id,
                kinds = _ref26.kinds;
              return id + ":" + kinds.join(",");
            })
            .join(" ");
    }

    function registerSuggestionAtSelectionListener(editor, listener) {
      var previous = editor.getEditorState().read($getSuggestionAtSelection, {
        editor: editor,
      });
      var previousKey = getSuggestionAtSelectionKey(previous);
      return editor.registerUpdateListener(function (_ref27) {
        var editorState = _ref27.editorState;
        var current = editorState.read($getSuggestionAtSelection, {
          editor: editor,
        });
        var key = getSuggestionAtSelectionKey(current);
        if (key !== previousKey) {
          var prev = previous;
          previous = current;
          previousKey = key;
          listener(current, prev);
        }
      });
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
      var _ref28 = selection.isBackward()
          ? [selection.focus, selection.anchor]
          : [selection.anchor, selection.focus],
        startPoint = _ref28[0],
        endPoint = _ref28[1];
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

    exports.$acceptSuggestion = $acceptSuggestion;
    exports.$acceptSuggestions = $acceptSuggestions;
    exports.$addMarkID = $addMarkID;
    exports.$createMarkNode = $createMarkNode;
    exports.$exportAcceptedJSON = $exportAcceptedJSON;
    exports.$exportSuggestionPreviewJSON = $exportSuggestionPreviewJSON;
    exports.$getAcceptedTextContent = $getAcceptedTextContent;
    exports.$getMarkIDs = $getMarkIDs;
    exports.$getMarkIDsAtSelection = $getMarkIDsAtSelection;
    exports.$getMarkIDsByFlavor = $getMarkIDsByFlavor;
    exports.$getNodeMarkIDs = $getNodeMarkIDs;
    exports.$getSuggestionAtSelection = $getSuggestionAtSelection;
    exports.$getSuggestionPreviewTextContent = $getSuggestionPreviewTextContent;
    exports.$isInlineDecoratorNode = $isInlineDecoratorNode;
    exports.$isMarkNode = $isMarkNode;
    exports.$migrateMarkNodesToMarkState = $migrateMarkNodesToMarkState;
    exports.$rejectSuggestion = $rejectSuggestion;
    exports.$rejectSuggestions = $rejectSuggestions;
    exports.$removeMarkID = $removeMarkID;
    exports.$selectAdjacentSuggestion = $selectAdjacentSuggestion;
    exports.$unwrapMarkNode = $unwrapMarkNode;
    exports.$wrapSelectionInMarkNode = $wrapSelectionInMarkNode;
    exports.DEFAULT_MARKABLE_NODES = DEFAULT_MARKABLE_NODES;
    exports.MARK_STATE_IDS_ATTRIBUTE = MARK_STATE_IDS_ATTRIBUTE;
    exports.MARK_STATE_KEY = MARK_STATE_KEY;
    exports.MarkBaseExtension = MarkBaseExtension;
    exports.MarkExtension = MarkExtension;
    exports.MarkNode = _MarkNode;
    exports.MarkStateExtension = MarkStateExtension;
    exports.SELECT_NEXT_SUGGESTION_COMMAND = SELECT_NEXT_SUGGESTION_COMMAND;
    exports.SELECT_PREVIOUS_SUGGESTION_COMMAND =
      SELECT_PREVIOUS_SUGGESTION_COMMAND;
    exports.SUGGESTED_DELETION_STATE_KEY = SUGGESTED_DELETION_STATE_KEY;
    exports.SUGGESTED_INSERTION_STATE_KEY = SUGGESTED_INSERTION_STATE_KEY;
    exports.SUGGESTION_REFUSED_COMMAND = SUGGESTION_REFUSED_COMMAND;
    exports.SuggestedDeletionExtension = SuggestedDeletionExtension;
    exports.SuggestedInsertionExtension = SuggestedInsertionExtension;
    exports.SuggestionExtension = SuggestionExtension;
    exports.SuggestionMarkupExtension = SuggestionMarkupExtension;
    exports.defineMarkExtension = defineMarkExtension;
    exports.getAcceptedJSON = getAcceptedJSON;
    exports.getSuggestionPreviewJSON = getSuggestionPreviewJSON;
    exports.registerMarkIDsListener = registerMarkIDsListener;
    exports.registerSuggestionAtSelectionListener =
      registerSuggestionAtSelectionListener;
  },
  null,
);
