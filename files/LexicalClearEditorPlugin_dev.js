__d(
  "LexicalClearEditorPlugin.dev",
  [
    "Lexical",
    "LexicalComposerContext",
    "LexicalExtensionClearEditorExtension",
    "react",
  ],
  function $module_LexicalClearEditorPlugin_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_closure_react;

    var react =
      _require_closure_react || (_require_closure_react = require("react"));

    var useLayoutEffectImpl = require("Lexical").CAN_USE_DOM
      ? react.useLayoutEffect
      : react.useEffect;

    function ClearEditorPlugin(_ref) {
      var onClear = _ref.onClear;
      var _LexicalComposerConte =
          require("LexicalComposerContext").useLexicalComposerContext(),
        editor = _LexicalComposerConte[0];
      useLayoutEffectImpl(
        function () {
          return require("LexicalExtensionClearEditorExtension").registerClearEditor(
            editor,
            onClear,
          );
        },
        [editor, onClear],
      );
      return null;
    }

    exports.ClearEditorPlugin = ClearEditorPlugin;
  },
  null,
);
