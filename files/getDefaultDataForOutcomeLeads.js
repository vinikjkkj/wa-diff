__d(
  "getDefaultDataForOutcomeLeads",
  [
    "AdsCLODefaultDestinationUtils",
    "AdsCTCSmartDefaultUtils",
    "AdsCallAdsPhoneCallRollbackUtils",
    "AdsLeadGenSmartDefaultUtils",
    "AdsMessagesDefaultDestinationUtils",
    "SharedSmartDefaultVariables",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      o("SharedSmartDefaultVariables").setEligibleLeadsPhoneCallRollback(!1);
      var n = o("AdsLeadGenSmartDefaultUtils").getDefaultFromPfrSource();
      if (n != null) return n;
      var a = e.leads;
      if (a == null || a.length === 0) return null;
      var i = o(
        "AdsMessagesDefaultDestinationUtils",
      ).getDefaultDataFromCTXLGUpsellSource();
      if (i != null) return i;
      var l = o(
        "AdsCLODefaultDestinationUtils",
      ).getDefaultDataFromCloPcrSource();
      if (l != null) return l;
      var s = a.find(function (e) {
          var t = e.source;
          if (
            t ===
            o("AdsCallAdsPhoneCallRollbackUtils")
              .CALL_ADS_CURRENT_ADVERTISER_SOURCE
          )
            return !1;
          if (t === "call_ads_source")
            return (
              o(
                "AdsCTCSmartDefaultUtils",
              ).logCTCSmartDefaultingSourceContainsCall(),
              !0
            );
          if (t === "web_ads_source") return !1;
          if (t === "ctwa_leads_defaulting") {
            var n;
            return (n = r("qex")._("3452")) != null ? n : !1;
          }
          return !0;
        }),
        u = e.l28_revenue_defaulting_band;
      if (
        (u != null && (t == null || t(u)),
        (s == null ? void 0 : s.source) === "call_ads_source" &&
          !o("AdsCallAdsPhoneCallRollbackUtils").isCurrentCallAdvertiser(a))
      ) {
        o("SharedSmartDefaultVariables").setEligibleLeadsPhoneCallRollback(!0);
        var c = o(
          "AdsCallAdsPhoneCallRollbackUtils",
        ).maybeApplyLeadsPhoneCallRollback();
        if (c != null) return c;
      }
      return s;
    }
    l.default = e;
  },
  98,
);
