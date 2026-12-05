__d(
  "LexicalExtensionWatchedSignal.dev",
  ["LexicalExtensionSignals"],
  function $module_LexicalExtensionWatchedSignal_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function watchedSignal(getSnapshot, register) {
      var dispose;
      return require("LexicalExtensionSignals").signal(getSnapshot(), {
        unwatched: function unwatched() {
          if (dispose) {
            dispose();
            dispose = undefined;
          }
        },
        watched: function watched() {
          this.value = getSnapshot();
          dispose = register(this);
        },
      });
    }

    exports.watchedSignal = watchedSignal;
  },
  null,
);
