__d(
  "LexicalExtensionRootElementExtension.dev",
  ["LexicalExtensionWatchedSignal"],
  function $module_LexicalExtensionRootElementExtension_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var RootElementExtension = {
      build: function build(editor) {
        return require("LexicalExtensionWatchedSignal").watchedSignal(
          function () {
            return editor.getRootElement();
          },
          function (rootElementSignal) {
            return editor.registerRootListener(function (rootElement) {
              rootElementSignal.value = rootElement;
            });
          },
        );
      },
      name: "@lexical/extension/RootElement",
    };

    exports.RootElementExtension = RootElementExtension;
  },
  null,
);
