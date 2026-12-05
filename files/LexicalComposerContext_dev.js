__d(
  "LexicalComposerContext.dev",
  ["react"],
  function $module_LexicalComposerContext_dev(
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

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var LexicalComposerContext = react.createContext(null);

    function createLexicalComposerContext(parent, theme) {
      var parentContext = null;
      if (parent != null) {
        parentContext = parent[1];
      }
      function getTheme() {
        if (theme != null) {
          return theme;
        }
        return parentContext != null ? parentContext.getTheme() : null;
      }
      return {
        getTheme: getTheme,
      };
    }

    function useLexicalComposerContext() {
      var composerContext = react.useContext(LexicalComposerContext);
      if (composerContext == null) {
        {
          formatDevErrorMessage(
            "LexicalComposerContext.useLexicalComposerContext: cannot find a LexicalComposerContext",
          );
        }
      }
      return composerContext;
    }

    exports.LexicalComposerContext = LexicalComposerContext;
    exports.createLexicalComposerContext = createLexicalComposerContext;
    exports.useLexicalComposerContext = useLexicalComposerContext;
  },
  null,
);
