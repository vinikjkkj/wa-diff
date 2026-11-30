__d(
  "AdsPreflightRecommendationHubDraftSyncCompletedReducerPlugin",
  ["AdsApplicationIDs"],
  function (t, n, r, o, a, i, l) {
    var e = {
        reduce: function (t, n) {
          return n.adsApplicationID !==
            r("AdsApplicationIDs").ADS_POWER_EDITOR || t.isSyncing == null
            ? t
            : babelHelpers.extends({}, t, { isSyncing: !1 });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
