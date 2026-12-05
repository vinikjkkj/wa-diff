__d(
  "LexicalExtensionHorizontalRuleExtension.dev",
  [
    "Lexical",
    "LexicalExtensionEditorStateExtension",
    "LexicalExtensionNodeSelectionExtension",
    "LexicalExtensionSignals",
    "LexicalUtils",
  ],
  function $module_LexicalExtensionHorizontalRuleExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var INSERT_HORIZONTAL_RULE_COMMAND = require("Lexical").createCommand(
      "INSERT_HORIZONTAL_RULE_COMMAND",
    );
    var _HorizontalRuleNode = (function (_Lexical$DecoratorNod) {
      function HorizontalRuleNode() {
        return _Lexical$DecoratorNod.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(HorizontalRuleNode, _Lexical$DecoratorNod);
      var _proto = HorizontalRuleNode.prototype;
      _proto.$config = function $config() {
        return this.config("horizontalrule", {
          extends: require("Lexical").DecoratorNode,
          importDOM: {
            hr: function hr() {
              return {
                conversion: $convertHorizontalRuleElement,
                priority: 0,
              };
            },
          },
        });
      };
      _proto.exportDOM = function exportDOM() {
        return {
          element: require("Lexical").$getDocument().createElement("hr"),
        };
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("hr");
        require("Lexical").addClassNamesToElement(element, config.theme.hr);
        return element;
      };
      _proto.getTextContent = function getTextContent() {
        return "\n";
      };
      _proto.isInline = function isInline() {
        return false;
      };
      _proto.updateDOM = function updateDOM() {
        return false;
      };
      return HorizontalRuleNode;
    })(require("Lexical").DecoratorNode);

    function $convertHorizontalRuleElement() {
      return {
        node: $createHorizontalRuleNode(),
      };
    }
    function $createHorizontalRuleNode() {
      return require("Lexical").$create(_HorizontalRuleNode);
    }

    function $isHorizontalRuleNode(node) {
      return node instanceof _HorizontalRuleNode;
    }
    function $toggleNodeSelection(node, shiftKey) {
      if (shiftKey === void 0) {
        shiftKey = false;
      }
      var selection = require("Lexical").$getSelection();
      var wasSelected = node.isSelected();
      var key = node.getKey();
      var nodeSelection;
      if (shiftKey && require("Lexical").$isNodeSelection(selection)) {
        nodeSelection = selection;
      } else {
        nodeSelection = require("Lexical").$createNodeSelection();
        require("Lexical").$setSelection(nodeSelection);
      }
      if (wasSelected) {
        nodeSelection["delete"](key);
      } else {
        nodeSelection.add(key);
      }
    }

    var HorizontalRuleExtension = {
      dependencies: [
        require("LexicalExtensionEditorStateExtension").EditorStateExtension,
        require("LexicalExtensionNodeSelectionExtension")
          .NodeSelectionExtension,
      ],
      name: "@lexical/extension/HorizontalRule",
      nodes: function nodes() {
        return [_HorizontalRuleNode];
      },
      register: function register(editor, config, state) {
        var _editor$_config$theme;
        var watchNodeKey = state.getDependency(
          require("LexicalExtensionNodeSelectionExtension")
            .NodeSelectionExtension,
        ).output.watchNodeKey;
        var nodeSelectionStore = require("LexicalExtensionSignals").signal({
          nodeSelections: new Map(),
        });
        var isSelectedClassName =
          (_editor$_config$theme = editor._config.theme.hrSelected) != null
            ? _editor$_config$theme
            : "selected";
        return require("Lexical").mergeRegister(
          editor.registerCommand(
            INSERT_HORIZONTAL_RULE_COMMAND,
            function (type) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var focusNode = selection.focus.getNode();
              if (focusNode !== null) {
                var horizontalRuleNode = $createHorizontalRuleNode();
                require("LexicalUtils").$insertNodeToNearestRoot(
                  horizontalRuleNode,
                );
              }
              return true;
            },
            require("Lexical").COMMAND_PRIORITY_EDITOR,
          ),
          editor.registerCommand(
            require("Lexical").CLICK_COMMAND,
            function (event) {
              if (require("Lexical").isDOMNode(event.target)) {
                var node = require("Lexical").$getNodeFromDOMNode(event.target);
                if ($isHorizontalRuleNode(node)) {
                  $toggleNodeSelection(node, event.shiftKey);
                  return true;
                }
              }
              return false;
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerMutationListener(
            _HorizontalRuleNode,
            function (nodes, payload) {
              require("LexicalExtensionSignals").batch(function () {
                var didChange = false;
                var _nodeSelectionStore$p = nodeSelectionStore.peek(),
                  nodeSelections = _nodeSelectionStore$p.nodeSelections;
                for (var _ref2 of nodes.entries()) {
                  var k = _ref2[0];
                  var v = _ref2[1];
                  if (v === "destroyed") {
                    nodeSelections["delete"](k);
                    didChange = true;
                  } else {
                    var prev = nodeSelections.get(k);
                    var dom = editor.getElementByKey(k);
                    if (prev) {
                      prev.domNode.value = dom;
                    } else {
                      didChange = true;
                      nodeSelections.set(k, {
                        domNode: require("LexicalExtensionSignals").signal(dom),
                        selectedSignal: watchNodeKey(k),
                      });
                    }
                  }
                }
                if (didChange) {
                  nodeSelectionStore.value = {
                    nodeSelections: nodeSelections,
                  };
                }
              });
            },
          ),
          require("LexicalExtensionSignals").effect(function () {
            var effects = [];
            var _loop = function _loop() {
              var domNode = _ref4.domNode;
              var selectedSignal = _ref4.selectedSignal;
              effects.push(
                require("LexicalExtensionSignals").effect(function () {
                  var dom = domNode.value;
                  if (dom) {
                    var isSelected = selectedSignal.value;
                    if (isSelected) {
                      require("Lexical").addClassNamesToElement(
                        dom,
                        isSelectedClassName,
                      );
                    } else {
                      require("Lexical").removeClassNamesFromElement(
                        dom,
                        isSelectedClassName,
                      );
                    }
                  }
                }),
              );
            };
            for (var _ref4 of nodeSelectionStore.value.nodeSelections.values()) {
              _loop();
            }
            return require("Lexical").mergeRegister.apply(
              require("Lexical"),
              Array.from(effects),
            );
          }),
        );
      },
    };

    exports.$createHorizontalRuleNode = $createHorizontalRuleNode;
    exports.$isHorizontalRuleNode = $isHorizontalRuleNode;
    exports.HorizontalRuleExtension = HorizontalRuleExtension;
    exports.HorizontalRuleNode = _HorizontalRuleNode;
    exports.INSERT_HORIZONTAL_RULE_COMMAND = INSERT_HORIZONTAL_RULE_COMMAND;
  },
  null,
);
