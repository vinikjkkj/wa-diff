__d(
  "WmiMetadataDb",
  ["MpsErrors", "WAResolvable", "WmiMetadataSchema"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (o("WAResolvable").Resolvable)();
    async function u(t) {
      try {
        var n = o("WmiMetadataSchema").makeSchema(t);
        return ((e = n), await n.init(), s.resolve(n), n);
      } catch (e) {
        throw o("MpsErrors").MpsErrors.classify(
          e,
          "metadata_db_init",
          "store_init_failed",
        );
      }
    }
    function c() {
      if (e == null)
        throw o("MpsErrors").MpsErrors.error(
          "used_before_init",
          "messenger_web_metadata DB is not initialized",
        );
      return e;
    }
    function d() {
      return s.promise;
    }
    ((l.makeMetadataDb = u),
      (l.getMetadataDb = c),
      (l.getMetadataDbPromise = d));
  },
  98,
);
