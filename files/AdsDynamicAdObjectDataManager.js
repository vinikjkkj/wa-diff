__d(
  "AdsDynamicAdObjectDataManager",
  [
    "AdsAdObjectFieldUtil",
    "AdsApplicationUtils",
    "AdsDynamicAdgroupDataManagerPreloader",
    "AdsDynamicCampaignDataManagerPreloader",
    "AdsDynamicCampaignGroupDataManagerPreloader",
    "AdsGraphAPI",
    "AdsMgmtPreloadingUtils",
    "AdsPEAdObjectTableDataManagerPreloader",
    "AdsPERouteName",
    "AdsPERouterHelper",
    "FBLogger",
    "Promise",
    "chunkArray",
    "filterNulls",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 100,
      u = new Set(["id", "name", "adset_id", "campaign_id"]);
    function c(e) {
      if (o("AdsApplicationUtils").isPowerEditor()) {
        var t = r("AdsPERouterHelper").getRouter();
        return t.hasActiveRoute(e);
      }
      return !1;
    }
    function d(e, t, n) {
      r("gkx")("3108") &&
        (e.size >= 20 || e.size === 5) &&
        (e.size * t.size > s || t.has("creative")) &&
        r("FBLogger")("ads_large_fanout", "dynamic_adgroup").warn(
          "%s call loaded more than %s fields: ids: %s, fields: %s",
          n,
          s,
          e.size,
          t.size,
        );
      var a = n != null ? n : i.id,
        l = Array.from(t).map(function (e) {
          return o("AdsAdObjectFieldUtil").AdgroupFields[e];
        }),
        c = { fields: Array.from(l), am_call_tags: { data_manager: a } },
        d = n === "AdsPEAdObjectTableDataManager",
        _ = d
          ? r("AdsPEAdObjectTableDataManagerPreloader").preloader
          : r("AdsDynamicAdgroupDataManagerPreloader").preloader,
        f = l.every(function (e) {
          return u.has(e);
        }),
        g = d ? (f ? 20 : 5) : null;
      return g != null ? m(e, g, c, _, a) : p(e, c, _, a);
    }
    function m(t, o, a, i, l) {
      var s = r("chunkArray")(Array.from(t), o),
        u = (e || (e = n("Promise"))).all(
          s.map(function (e) {
            return p(new Set(e), a, i, l);
          }),
        );
      return u.then(function (e) {
        return e.reduce(function (e, t) {
          return babelHelpers.extends({}, e, t);
        });
      });
    }
    function p(e, t, n, a) {
      var i = Array.from(e),
        l = o("AdsGraphAPI")
          .get(a)
          .objects("dynamic_adgroup", i, !0)
          .preloadedBy(n, o("AdsMgmtPreloadingUtils").defaultConfig)
          .get(t);
      return l.then(
        function (t) {
          var n = e.size,
            o = Object.keys(t).length;
          return (
            o !== n &&
              r("FBLogger")("ads").warn(
                "Tried to load %s adgroup IDs, but received %s! This indicates a problem on the backend. IDs: %s",
                n,
                o,
                i.join(","),
              ),
            t
          );
        },
        function (e) {
          throw e;
        },
      );
    }
    function _(e, t, n) {
      var a = o("AdsAdObjectFieldUtil").CampaignGroupFields,
        l = r("filterNulls")(
          Array.from(t).map(function (e) {
            return a[e];
          }),
        ),
        s = n === "AdsPEAdObjectTableDataManager",
        u = Array.from(e),
        d = o("AdsGraphAPI")
          .get(n != null ? n : i.id)
          .objects("dynamic_campaign_group", u, !0)
          .preloadedBy(
            s
              ? r("AdsPEAdObjectTableDataManagerPreloader").preloader
              : r("AdsDynamicCampaignGroupDataManagerPreloader").preloader,
            s
              ? o("AdsMgmtPreloadingUtils").defaultConfig
              : babelHelpers.extends(
                  {},
                  o("AdsMgmtPreloadingUtils").defaultConfig,
                  {
                    isScenarioOngoing: function () {
                      return (
                        o(
                          "AdsMgmtPreloadingUtils",
                        ).defaultConfig.isScenarioOngoing() &&
                        c(r("AdsPERouteName").CAMPAIGNS)
                      );
                    },
                  },
                ),
          )
          .get({
            fields: Array.from(l),
            am_call_tags: { data_manager: n != null ? n : i.id },
          });
      return d.then(
        function (t) {
          var n = e.size,
            o = Object.keys(t).length;
          return (
            o !== n &&
              r("FBLogger")("ads").warn(
                "Tried to load %s campaign group IDs, but received %s! This indicates a problem on the backend. IDs: %s",
                n,
                o,
                u.join(","),
              ),
            t
          );
        },
        function (e) {
          throw e;
        },
      );
    }
    function f(e, t, n) {
      var a = o("AdsAdObjectFieldUtil").CampaignFields,
        l = Array.from(t).map(function (e) {
          return a[e];
        }),
        s = n === "AdsPEAdObjectTableDataManager",
        u = Array.from(e),
        d = o("AdsGraphAPI")
          .get(n != null ? n : i.id)
          .objects("dynamic_campaign", u, !0)
          .preloadedBy(
            s
              ? r("AdsPEAdObjectTableDataManagerPreloader").preloader
              : r("AdsDynamicCampaignDataManagerPreloader").preloader,
            s
              ? o("AdsMgmtPreloadingUtils").defaultConfig
              : babelHelpers.extends(
                  {},
                  o("AdsMgmtPreloadingUtils").defaultConfig,
                  {
                    isScenarioOngoing: function () {
                      return (
                        o(
                          "AdsMgmtPreloadingUtils",
                        ).defaultConfig.isScenarioOngoing() &&
                        c(r("AdsPERouteName").ADSETS)
                      );
                    },
                  },
                ),
          )
          .get({
            fields: Array.from(l),
            am_call_tags: { data_manager: n != null ? n : i.id },
          });
      return d.then(
        function (t) {
          var n = e.size,
            o = Object.keys(t).length;
          return (
            o !== n &&
              r("FBLogger")("ads").warn(
                "Tried to load %s campaign IDs, but received %s! This indicates a problem on the backend. IDs: %s",
                n,
                o,
                u.join(","),
              ),
            t
          );
        },
        function (e) {
          throw e;
        },
      );
    }
    ((l.loadAdgroups = d), (l.loadCampaignGroups = _), (l.loadCampaigns = f));
  },
  98,
);
