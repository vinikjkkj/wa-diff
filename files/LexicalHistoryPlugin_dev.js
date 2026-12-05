__d(
  "LexicalHistoryPlugin.dev",
  ["LexicalComposerContext", "LexicalHistory", "react"],
  function $module_LexicalHistoryPlugin_dev(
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

    function useHistory(editor, externalHistoryState, delay) {
      if (delay === void 0) {
        delay = 1000;
      }
      var historyState = react.useMemo(
        function () {
          return (
            externalHistoryState ||
            require("LexicalHistory").createEmptyHistoryState()
          );
        },
        [externalHistoryState],
      );
      react.useEffect(
        function () {
          return require("LexicalHistory").registerHistory(
            editor,
            historyState,
            delay,
          );
        },
        [delay, editor, historyState],
      );
    }

    function HistoryPlugin(_ref) {
      var delay = _ref.delay,
        externalHistoryState = _ref.externalHistoryState;
      var _LexicalComposerConte =
          require("LexicalComposerContext").useLexicalComposerContext(),
        editor = _LexicalComposerConte[0];
      useHistory(editor, externalHistoryState, delay);
      return null;
    }

    exports.createEmptyHistoryState =
      require("LexicalHistory").createEmptyHistoryState;
    exports.HistoryPlugin = HistoryPlugin;
  },
  null,
);
