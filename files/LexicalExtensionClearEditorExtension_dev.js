__d(
  "LexicalExtensionClearEditorExtension.dev",
  ["Lexical", "LexicalExtensionNamedSignals", "LexicalExtensionSignals"],
  function $module_LexicalExtensionClearEditorExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function $defaultOnClear() {
      var root = require("Lexical").$getRoot();
      var selection = require("Lexical").$getSelection();
      var paragraph = require("Lexical").$createParagraphNode();
      root.clear();
      root.append(paragraph);
      if (selection !== null) {
        paragraph.select();
      }
      if (require("Lexical").$isRangeSelection(selection)) {
        selection.format = 0;
      }
    }
    function registerClearEditor(editor, $onClear) {
      if ($onClear === void 0) {
        $onClear = $defaultOnClear;
      }
      return editor.registerCommand(
        require("Lexical").CLEAR_EDITOR_COMMAND,
        function () {
          $onClear();
          return true;
        },
        require("Lexical").COMMAND_PRIORITY_EDITOR,
      );
    }

    var ClearEditorExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        $onClear: $defaultOnClear,
      },
      name: "@lexical/extension/ClearEditor",
      register: function register(editor, config, state) {
        var _state$getOutput = state.getOutput(),
          $onClear = _state$getOutput.$onClear;
        return require("LexicalExtensionSignals").effect(function () {
          return registerClearEditor(editor, $onClear.value);
        });
      },
    };

    exports.ClearEditorExtension = ClearEditorExtension;
    exports.registerClearEditor = registerClearEditor;
  },
  null,
);
