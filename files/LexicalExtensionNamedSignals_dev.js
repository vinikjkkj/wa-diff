__d(
  "LexicalExtensionNamedSignals.dev",
  ["LexicalExtensionSignals"],
  function $module_LexicalExtensionNamedSignals_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function namedSignals(defaults, opts) {
      if (opts === void 0) {
        opts = {};
      }

      var initial = {};
      for (var k in defaults) {
        var v = opts[k];
        var store = require("LexicalExtensionSignals").signal(
          v === undefined ? defaults[k] : v,
        );
        initial[k] = store;
      }
      return initial;
    }

    exports.namedSignals = namedSignals;
  },
  null,
);
