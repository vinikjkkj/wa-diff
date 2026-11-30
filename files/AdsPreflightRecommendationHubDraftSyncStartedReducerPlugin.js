__d(
  "AdsPreflightRecommendationHubDraftSyncStartedReducerPlugin",
  ["AdsApplicationIDs", "qex"],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        ((e = {}),
        (e.campaign = new Set(["name", "status"])),
        (e.ad_set = new Set(["name", "status"])),
        (e.ad = new Set(["name", "status"])),
        e);
    function u(e) {
      if (e == null) return !1;
      var t = Object.entries(e);
      return (
        t.length > 0 &&
        t.every(function (e) {
          var t = e[0],
            n = e[1];
          return n.every(function (e) {
            var n;
            return ((n = s[t]) == null ? void 0 : n.has(e)) === !0;
          });
        })
      );
    }
    var c = {
        reduce: function (t, n) {
          var e = n.adsApplicationID,
            o = n.changedFieldsByObjectType;
          return e !== r("AdsApplicationIDs").ADS_POWER_EDITOR || o === void 0
            ? t
            : babelHelpers.extends({}, t, {
                isSyncing: !(u(o) && r("qex")._("2768") === !0),
              });
        },
      },
      d = c;
    l.default = d;
  },
  98,
);
