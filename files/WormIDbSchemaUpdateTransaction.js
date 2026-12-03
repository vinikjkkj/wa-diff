__d(
  "WormIDbSchemaUpdateTransaction",
  ["WormIDbUpgrade", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e, t) {
        ((this.$1 = e), (this.$2 = t));
      }
      var t = e.prototype;
      return (
        (t.createStore = function (t) {
          if (!Object.hasOwn(this.$2, t))
            throw r("err")("Store not declared: " + t);
          o("WormIDbUpgrade").createStoreFromDescriptor(this.$1, t, this.$2[t]);
        }),
        (t.deleteStore = function (t) {
          if (!Object.hasOwn(this.$2, t))
            throw r("err")("Store not declared: " + t);
          this.$1.deleteObjectStore(t);
        }),
        e
      );
    })();
    l.WormIDbSchemaUpdateTransaction = e;
  },
  98,
);
