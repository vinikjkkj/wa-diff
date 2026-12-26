__d(
  "AdsInsightsRelatedMediaBreakdownGating",
  ["AdsObjectTypes", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [r("AdsObjectTypes").ACCOUNT, r("AdsObjectTypes").CAMPAIGN_GROUP];
    function s(t) {
      return t != null && !e.includes(t);
    }
    function u() {
      var e;
      return d() ? !0 : (e = r("qex")._("884")) != null ? e : !1;
    }
    function c(e) {
      !s(e) || d() || r("qex")._("831");
    }
    function d() {
      return r("gkx")("9686");
    }
    function m(e) {
      return s(e) && u();
    }
    function p(e, t) {
      var n;
      return m(t)
        ? babelHelpers.extends(
            {},
            e,
            ((n = {}), (n.creative_relaxation_asset_type = !1), n),
          )
        : e;
    }
    function _(t, n) {
      return n != null &&
        e.includes(n) &&
        t.length === 2 &&
        t.includes("creative_relaxation_asset_type") &&
        t.includes("creative_automation_asset_id")
        ? ["creative_relaxation_asset_type"]
        : t.length === 1 && t[0] === "creative_relaxation_asset_type" && m(n)
          ? ["creative_relaxation_asset_type", "creative_automation_asset_id"]
          : t;
    }
    function f(e, t) {
      e.includes("creative_relaxation_asset_type") && c(t);
    }
    ((l.RELATED_MEDIA_ASSETS_HIDDEN_LEVELS = e),
      (l.getIsRelatedMediaAssetBreakdownOfferedWithoutExposure = u),
      (l.logRelatedMediaAssetBreakdownExposure = c),
      (l.getIsRelatedMediaAssetBreakdownOfferedAtLevelWithoutExposure = m),
      (l.getHiddenEntriesToClear = p),
      (l.getRelatedMediaBreakdownsAtLevel = _),
      (l.logRelatedMediaAssetBreakdownExposureOnLevelChange = f));
  },
  98,
);
