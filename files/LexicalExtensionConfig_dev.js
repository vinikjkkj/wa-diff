__d(
  "LexicalExtensionConfig.dev",
  ["Lexical"],
  function $module_LexicalExtensionConfig_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function getKnownTypesAndNodes(config) {
      var types = new Set();
      var nodes = new Set();
      for (var klassOrReplacement of getNodeConfig(config)) {
        var klass =
          typeof klassOrReplacement === "function"
            ? klassOrReplacement
            : klassOrReplacement.replace;

        void require("Lexical").getStaticNodeConfig(klass);
        types.add(klass.getType());
        nodes.add(klass);
      }
      return {
        nodes: nodes,
        types: types,
      };
    }
    function getNodeConfig(config) {
      return (
        (typeof config.nodes === "function" ? config.nodes() : config.nodes) ||
        []
      );
    }

    exports.getKnownTypesAndNodes = getKnownTypesAndNodes;
    exports.getNodeConfig = getNodeConfig;
  },
  null,
);
