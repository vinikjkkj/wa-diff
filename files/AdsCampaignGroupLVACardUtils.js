__d(
  "AdsCampaignGroupLVACardUtils",
  [
    "fbt",
    "AdsAPIObjectives",
    "AdsUEditorSkipLiveVideoFragmentInSchedule.entrypointutils",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return r("gkx")("13780") || r("gkx")("5608");
    }
    function d(e) {
      return e ? r("gkx")("1741") : r("gkx")("13780");
    }
    function m(e) {
      return e ? r("gkx")("25196") : r("gkx")("5608");
    }
    function p(e) {
      return e ? r("gkx")("19333") : r("gkx")("6004");
    }
    function _(e) {
      return e ? r("gkx")("894") : r("gkx")("12215");
    }
    function f(e, t) {
      return e && p(t);
    }
    function g() {
      return r("justknobx")._("6237")
        ? f(
            o(
              "AdsUEditorSkipLiveVideoFragmentInSchedule.entrypointutils",
            ).isEligibleForCampaignGroupLVACard(),
            !0,
          )
        : r("gkx")("1741");
    }
    function h(e) {
      var t,
        n = [
          (t = r("AdsAPIObjectives")).OUTCOME_ENGAGEMENT,
          t.OUTCOME_AWARENESS,
          t.OUTCOME_SALES,
          t.OUTCOME_LEADS,
        ];
      return (
        r("justknobx")._("5440") && n.push(r("AdsAPIObjectives").LINK_CLICKS),
        r("justknobx")._("5522") && n.push(r("AdsAPIObjectives").APP_INSTALLS),
        n.includes(e)
      );
    }
    var y = new Set([(e = r("AdsAPIObjectives")).OUTCOME_LEADS]),
      C = new Set([e.OUTCOME_ENGAGEMENT, e.OUTCOME_SALES, e.LINK_CLICKS]),
      b = new Set([e.OUTCOME_ENGAGEMENT, e.OUTCOME_SALES]);
    function v(e) {
      return h(e) && !y.has(e) && g();
    }
    function S(e, t) {
      var n = (t == null ? void 0 : t.silent) === !0,
        o = [];
      if (!h(e)) return o;
      var a = C.has(e),
        i = d(n),
        l = a || !i,
        s = l && m(n),
        u = i || s;
      if (!u) return o;
      var c = i;
      (r("justknobx")._("6237") && (c = f(u, n)),
        !y.has(e) && c && o.push("FACEBOOK"));
      var p = a && _(n);
      if (
        (p && o.push("INSTAGRAM"),
        o.includes("FACEBOOK") && o.includes("INSTAGRAM") && b.has(e))
      ) {
        var g = n ? r("gkx")("27075") : r("gkx")("27076");
        g && o.push("FACEBOOK_AND_INSTAGRAM");
      }
      return o;
    }
    function R(e) {
      return e === "CURRENT_LIVE" || e === "SCHEDULED_LIVE";
    }
    ((l.isEligibleForCampaignGroupLVACard = o(
      "AdsUEditorSkipLiveVideoFragmentInSchedule.entrypointutils",
    ).isEligibleForCampaignGroupLVACard),
      (l.getLiveVideoDisabledByCatalogAdsMessage = u),
      (l.isEligibleForCampaignGroupLVACardWithExposureLogging = c),
      (l.isFBDestinationEligibleForCampaignGroupLVACard = g),
      (l.isEligibleObjectiveForCampaignGroupLVACard = h),
      (l.isFBDestinationVisibleInCampaignGroupLVACard = v),
      (l.getEligibleLVADestinations = S),
      (l.isFBLiveVideoAdType = R));
  },
  226,
);
