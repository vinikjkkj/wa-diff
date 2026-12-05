__d(
  "LexicalExtensionNormalizeInlineElementsExtension.dev",
  ["Lexical", "LexicalExtensionNamedSignals", "LexicalExtensionSignals"],
  function $module_LexicalExtensionNormalizeInlineElementsExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function deleteEmptyInline(node) {
      if (
        require("Lexical").$isElementNode(node) &&
        node.isInline() &&
        node.isEmpty()
      ) {
        node.remove();
        if (node.canBeEmpty()) {
          console.warn(
            "Empty inline elements are removed from the EditorState, so returning 'true' from " +
              node.constructor.name +
              ".canBeEmpty() is not allowed",
          );
        }
      }
    }

    var NormalizeInlineElementsExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: false,
      },
      name: "@lexical/NormalizeInlineElements",
      register: function register(editor, config, state) {
        var stores = state.getOutput();
        return require("LexicalExtensionSignals").effect(function () {
          if (!stores.disabled.value) {
            var disposeTransformers = [];
            var _loop = function _loop() {
              var klass = _ref2.klass;
              var transforms = _ref2.transforms;
              if (
                klass.prototype instanceof require("Lexical").ElementNode &&
                klass.prototype.isInline !==
                  require("Lexical").ElementNode.prototype.isInline
              ) {
                transforms.add(deleteEmptyInline);
                disposeTransformers.push(function () {
                  return transforms["delete"](deleteEmptyInline);
                });
              }
            };
            for (var _ref2 of editor._nodes.values()) {
              _loop();
            }
            return function () {
              return disposeTransformers.forEach(function (fn) {
                return fn();
              });
            };
          }
        });
      },
    };

    exports.NormalizeInlineElementsExtension = NormalizeInlineElementsExtension;
  },
  null,
);
