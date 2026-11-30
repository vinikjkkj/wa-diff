__d(
  "AdsEventsManagerCustomAttributionHoldoutUtils",
  ["gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
      "AppendAttribution",
      "AppendClickAttribution",
      "UpdatePurchase",
      "UpdateVisit",
    ];
    function s(t) {
      return t == null
        ? !1
        : e.some(function (e) {
            return e === t;
          });
    }
    function u() {
      return r("gkx")("11891") || r("gkx")("170");
    }
    function c(e) {
      return u() && s(e);
    }
    function d(e, t) {
      return c(e != null ? e : void 0)
        ? t === "TOUCHPOINT_TYPE"
          ? r("gkx")("13542") || r("gkx")("11547")
          : t === "TIME_SPAN"
            ? r("gkx")("20249") || r("gkx")("20214")
            : !1
        : !1;
    }
    function m() {
      return r("gkx")("13212") || r("gkx")("5940");
    }
    function p() {
      return !r("justknobx")._("330");
    }
    ((l.CUSTOM_ATTRIBUTION_EVENTS = e),
      (l.isCustomAttributionEvent = s),
      (l.canSeeCustomAttributionOpenBetaUX = u),
      (l.isCustomAttributionScenario = c),
      (l.isPassbackBreakdownScenario = d),
      (l.isCustomAttributionCampaignCreationEnabled = m),
      (l.shouldShowCustomAttributionBetaPill = p));
  },
  98,
);
