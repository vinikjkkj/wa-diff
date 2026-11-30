__d(
  "AdsPEDraftSync-resolvers",
  ["AdsDML", "AdsDMLUtils", "AdsPEDraftSyncStore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsDMLUtils").storeToQuery({
      dataGetter: function (t, n) {
        return { isSyncing: n.isSyncing() };
      },
      store: r("AdsPEDraftSyncStore"),
    });
    function s(t) {
      return o("AdsDML").subscribeQueryLive(e, t);
    }
    function u(e) {
      return e.isSyncing;
    }
    ((l.AdsPEDraftSync = s), (l.is_syncing = u));
  },
  98,
);
