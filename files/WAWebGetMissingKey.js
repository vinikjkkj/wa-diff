__d(
  "WAWebGetMissingKey",
  ["WAWebRunInTransaction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebRunInTransaction").runInTransaction(
        { MissingKeyStore: !0 },
        function (e) {
          var t = e.MissingKeyStore;
          return t.getAll();
        },
        "getAllMissingKeys",
      );
    }
    function s(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { MissingKeyStore: !0 },
        function (t) {
          var n = t.MissingKeyStore;
          return n.bulkGet(e);
        },
        "bulkGetMissingKeys",
      );
    }
    function u() {
      return o("WAWebRunInTransaction").runInTransaction(
        { MissingKeyStore: !0 },
        function (e) {
          var t = e.MissingKeyStore;
          return t.count();
        },
        "getMissingKeyCount",
      );
    }
    function c(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { MissingKeyStore: !0 },
        function (t) {
          var n = t.MissingKeyStore;
          return n.bulkUpdate(e);
        },
        "bulkUpdateMissingKeys",
      );
    }
    ((l.getAllMissingKeysInTransaction = e),
      (l.bulkGetMissingKeysInTransaction = s),
      (l.getMissingKeyCountTransaction = u),
      (l.bulkUpdateMissingKeysInTransaction = c));
  },
  98,
);
