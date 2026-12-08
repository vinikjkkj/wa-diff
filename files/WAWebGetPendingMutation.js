__d(
  "WAWebGetPendingMutation",
  ["WAWebRunInTransaction"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { PendingMutationStore: !0 },
        function (t) {
          var n = t.PendingMutationStore;
          return n.getByCollection(e);
        },
        "getSyncPendingMutationsByCollection",
      );
    }
    function s() {
      return o("WAWebRunInTransaction").runInTransaction(
        { PendingMutationStore: !0 },
        function (e) {
          var t = e.PendingMutationStore;
          return t.getAll();
        },
        "getAllSyncPendingMutations",
      );
    }
    function u(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { PendingMutationStore: !0 },
        function (t) {
          var n = t.PendingMutationStore;
          return n.bulkCreate(e);
        },
        "bulkCreateSyncPendingMutations",
      );
    }
    ((l.getSyncPendingMutationsByCollectionInTransaction = e),
      (l.getAllSyncPendingMutationsInTransaction = s),
      (l.bulkCreateSyncPendingMutationsInTransaction = u));
  },
  98,
);
