__d(
  "LexicalExtensionGetExtensionDependency.dev",
  [
    "Lexical",
    "LexicalExtensionGetExtensionDependencyFromEditor",
    "LexicalExtensionGetPeerDependencyFromEditor",
  ],
  function $module_LexicalExtensionGetExtensionDependency_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function $getExtensionDependency(extension) {
      return require("LexicalExtensionGetExtensionDependencyFromEditor").getExtensionDependencyFromEditor(
        require("Lexical").$getEditor(),
        extension,
      );
    }

    function $getExtensionOutput(extension) {
      return $getExtensionDependency(extension).output;
    }

    function $getPeerDependency(extensionName) {
      return require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
        require("Lexical").$getEditor(),
        extensionName,
      );
    }

    exports.$getExtensionDependency = $getExtensionDependency;
    exports.$getExtensionOutput = $getExtensionOutput;
    exports.$getPeerDependency = $getPeerDependency;
  },
  null,
);
