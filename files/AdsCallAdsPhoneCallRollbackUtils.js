__d(
  "AdsCallAdsPhoneCallRollbackUtils",
  [
    "AdsAPIObjectives",
    "AdsInterfacesLogger",
    "AdsPromotedObjectTypes",
    "SharedSmartDefaultVariables",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "call_ads_current_advertiser";
    function s(t) {
      return t.some(function (t) {
        var n = t.source;
        return n === e;
      });
    }
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("1958") === !0 : r("qex")._("1959") === !0
      );
    }
    function c() {
      return u(!1)
        ? {
            conversion_location: r("AdsPromotedObjectTypes").PIXEL,
            source: "sales_phone_call_rollback",
          }
        : null;
    }
    function d() {
      return u(!1)
        ? {
            conversion_location: r("AdsPromotedObjectTypes").ON_AD,
            source: "leads_phone_call_rollback",
          }
        : null;
    }
    function m(e, t, n, a, i) {
      if (
        t === r("AdsAPIObjectives").OUTCOME_SALES &&
        o("SharedSmartDefaultVariables").getEligibleSalesPhoneCallRollback()
      )
        o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(!1);
      else if (
        t === r("AdsAPIObjectives").OUTCOME_LEADS &&
        o("SharedSmartDefaultVariables").getEligibleLeadsPhoneCallRollback()
      )
        o("SharedSmartDefaultVariables").setEligibleLeadsPhoneCallRollback(!1);
      else return;
      p(e, t, n, a, i);
    }
    function p(e, t, n, o, a) {
      var i,
        l = u(!0);
      r("AdsInterfacesLogger").log({
        eventName: "call_ads_redefault_preflight_exposure",
        data:
          ((i = {}),
          (i.ad_account_id = e.account_id),
          (i.campaign_id = a),
          (i.objective = t),
          (i.optimization_goal = o),
          (i.campaign_destination_type = n),
          (i.source = l ? "test" : "control"),
          i),
      });
    }
    ((l.CALL_ADS_CURRENT_ADVERTISER_SOURCE = e),
      (l.isCurrentCallAdvertiser = s),
      (l.isInCallAdsPhoneCallReDefaultQE = u),
      (l.maybeApplySalesPhoneCallRollback = c),
      (l.maybeApplyLeadsPhoneCallRollback = d),
      (l.maybeLogCallAdsReDefaultExposure = m));
  },
  98,
);
