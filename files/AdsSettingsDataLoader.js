__d(
  "AdsSettingsDataLoader",
  [
    "AdsBudgetPoolGatingUtils",
    "AdsGraphAPI",
    "AdsMgmtPreloadingUtils",
    "AdsMgmtValueOptimizationQuickViewExperimentUtils",
    "AdsSettingsDataLoaderFields",
    "AdsSettingsDataLoaderPreloader",
    "GraphAPIFieldUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = t;
      if (Object.prototype.hasOwnProperty.call(t, "default_column_preset")) {
        var a = t.default_column_preset;
        r = babelHelpers.extends({}, t, {
          default_column_preset_id:
            a != null && typeof a == "object" ? a.id : 0,
        });
      }
      return o("AdsGraphAPI")
        .get(n != null ? n : i.id)
        .adaccount(e)
        .edge("user_settings")
        .post(r);
    }
    function s(e, t) {
      var n = {
        fields: [
          o("GraphAPIFieldUtils").getFieldWithSubfields("user_settings", t),
        ],
      };
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .preloadedBy(
          o("AdsSettingsDataLoaderPreloader").preloader,
          o("AdsMgmtPreloadingUtils").defaultConfig,
        )
        .declareOnly()
        .get(n);
    }
    function u(e, t) {
      return s(e, t)
        .go()
        .then(function (e) {
          var n = e.user_settings || {};
          return (
            typeof n == "object" &&
              t.forEach(function (e) {
                Object.prototype.hasOwnProperty.call(n, e) || (n[e] = void 0);
              }),
            n || {}
          );
        });
    }
    function c() {
      var e = o(
          "AdsMgmtValueOptimizationQuickViewExperimentUtils",
        ).getIsAccountInQuickViewsValueOptimizedWithoutExposure(),
        t = o(
          "AdsBudgetPoolGatingUtils",
        ).getIsAccountInBudgetPoolsCreationWithoutExposure(),
        n = r("AdsSettingsDataLoaderFields").reporting_fields,
        a = d(
          n,
          new Map([
            ["recently_used_quick_views", !1],
            ["has_used_quick_views_panel", !1],
            ["value_optimized_qv_created", e],
            ["budget_pool_qv_created", t],
            ["value_qv_nux_impressions", e],
            ["value_suggested_column_status", e],
          ]),
        );
      return a;
    }
    function d(e, t) {
      if (t.size === 0) return e;
      var n = e,
        r = function () {
          var e = o[0],
            t = o[1];
          t ||
            (n = n.filter(function (t) {
              return t !== e;
            }));
        };
      for (var o of t.entries()) r();
      return n;
    }
    ((l.updateSettings = e), (l.loadSettings = u), (l.getReportingFields = c));
  },
  98,
);
