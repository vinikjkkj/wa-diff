__d(
  "LexicalExtensionInitialStateExtension.dev",
  ["Lexical"],
  function $module_LexicalExtensionInitialStateExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_Lexical;

    var HISTORY_MERGE_OPTIONS = {
      tag: (_require_Lexical = require("Lexical")).HISTORY_MERGE_TAG,
    };
    function $defaultInitializer() {
      var root = require("Lexical").$getRoot();
      if (root.isEmpty()) {
        root.append(require("Lexical").$createParagraphNode());
      }
    }

    var InitialStateExtension = {
      config: {
        setOptions: HISTORY_MERGE_OPTIONS,
        updateOptions: HISTORY_MERGE_OPTIONS,
      },
      init: function init(_ref) {
        var _ref$$initialEditorSt = _ref.$initialEditorState,
          $initialEditorState =
            _ref$$initialEditorSt === void 0
              ? $defaultInitializer
              : _ref$$initialEditorSt;
        return {
          $initialEditorState: $initialEditorState,
          initialized: false,
        };
      },

      afterRegistration: function afterRegistration(
        editor,
        _ref2,

        state,
      ) {
        var updateOptions = _ref2.updateOptions,
          setOptions = _ref2.setOptions;
        var initResult = state.getInitResult();
        if (!initResult.initialized) {
          initResult.initialized = true;
          var $initialEditorState = initResult.$initialEditorState;
          if (require("Lexical").$isEditorState($initialEditorState)) {
            editor.setEditorState($initialEditorState, setOptions);
          } else if (typeof $initialEditorState === "function") {
            editor.update(function () {
              $initialEditorState(editor);
            }, updateOptions);
          } else if (
            $initialEditorState &&
            (typeof $initialEditorState === "string" ||
              typeof $initialEditorState === "object")
          ) {
            var parsedEditorState =
              editor.parseEditorState($initialEditorState);
            editor.setEditorState(parsedEditorState, setOptions);
          }
        }
        return function () {};
      },
      name: "@lexical/extension/InitialState",

      nodes: [
        _require_Lexical.RootNode,
        _require_Lexical.TextNode,
        _require_Lexical.LineBreakNode,
        _require_Lexical.TabNode,
        _require_Lexical.ParagraphNode,
      ],
    };

    exports.InitialStateExtension = InitialStateExtension;
  },
  null,
);
