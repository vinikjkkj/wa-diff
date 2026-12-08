__d(
  "WAWebGetSyncAction",
  ["WAWebRunInTransaction", "WAWebSyncdConst"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (e) {
          var t = e.SyncActionStore;
          return t.count();
        },
        "countSyncActions",
      );
    }
    function s(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.get(e);
        },
        "getSyncAction",
      );
    }
    function u(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getByCollections(e);
        },
        "getSyncActionsByCollections",
      );
    }
    function c(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getByIndexMacs(e);
        },
        "getSyncActionsByIndexMacs",
      );
    }
    function d(e, t) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (n) {
          var r = n.SyncActionStore;
          return r.getByCollectionAndIndex(e, t);
        },
        "getSyncActionsByCollectionAndIndexes",
      );
    }
    function m(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getByActionStates(e);
        },
        "getSyncActionsByActionStates",
      );
    }
    function p(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getIndexesByActionStates(e);
        },
        "getSyncActionIndexesByActionStates",
      );
    }
    function _(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getByIndexes(e);
        },
        "getSyncActionsByIndexes",
      );
    }
    function f(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n.getByModelInfos(e);
        },
        "getSyncActionsByModelInfos",
      );
    }
    function g() {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (e) {
          var t = e.SyncActionStore;
          return t.getAll();
        },
        "getAllSyncActions",
      );
    }
    function h(e) {
      return o("WAWebRunInTransaction").runInTransaction(
        { SyncActionStore: !0 },
        function (t) {
          var n = t.SyncActionStore;
          return n
            .getByActionStates([o("WAWebSyncdConst").SyncActionState.Orphan])
            .then(function (t) {
              return t.filter(function (t) {
                return (
                  t.modelType != null &&
                  o("WAWebSyncdConst").SyncModelType.cast(t.modelType) === e
                );
              });
            });
        },
        "getOrphanSyncActionsByModelType",
      );
    }
    ((l.countSyncActionsInTransaction = e),
      (l.getSyncActionInTransaction = s),
      (l.getSyncActionsByCollectionsInTransaction = u),
      (l.getSyncActionsByIndexMacsInTransaction = c),
      (l.getSyncActionsByCollectionAndIndexesInTransaction = d),
      (l.getSyncActionsByActionStatesInTransaction = m),
      (l.getSyncActionIndexesByActionStatesInTransaction = p),
      (l.getSyncActionsByIndexesInTransaction = _),
      (l.getSyncActionsByModelInfosInTransaction = f),
      (l.getAllSyncActions = g),
      (l.getOrphanSyncActionsByModelTypeInTransaction = h));
  },
  98,
);
