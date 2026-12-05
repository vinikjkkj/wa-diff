__d(
  "LexicalExtensionComposer.dev",
  [
    "Lexical",
    "LexicalExtensionGetExtensionDependencyFromEditor",
    "LexicalExtensionLexicalBuilder",
    "LexicalReactExtension",
    "LexicalReactProviderExtension",
    "react",
  ],
  function $module_LexicalExtensionComposer_dev(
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
    var jsxRuntime = _require_closure_react;

    function LexicalExtensionComposer(_ref) {
      var extension = _ref.extension,
        children = _ref.children,
        contentEditable = _ref.contentEditable;
      var editor = react.useMemo(
        function () {
          var builder =
            require("LexicalExtensionLexicalBuilder").LexicalBuilder.fromExtensions(
              [
                require("LexicalReactProviderExtension").ReactProviderExtension,
                require("Lexical").configExtension(
                  require("LexicalReactExtension").ReactExtension,
                  contentEditable === undefined
                    ? {}
                    : {
                        contentEditable: contentEditable,
                      },
                ),
                extension,
              ],
            );
          return builder.buildEditor();
        },
        [contentEditable, extension],
      );
      react.useEffect(
        function () {
          var didMount = false;
          queueMicrotask(function () {
            didMount = true;
          });
          return function () {
            if (didMount) {
              editor.dispose();
            }
          };
        },
        [editor],
      );
      var Component =
        require("LexicalExtensionGetExtensionDependencyFromEditor").getExtensionDependencyFromEditor(
          editor,
          require("LexicalReactExtension").ReactExtension,
        ).output.Component;
      return jsxRuntime.jsx(Component, {
        children: children,
      });
    }

    exports.LexicalExtensionComposer = LexicalExtensionComposer;
  },
  null,
);
