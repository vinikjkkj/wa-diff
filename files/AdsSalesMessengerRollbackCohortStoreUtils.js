__d(
  "AdsSalesMessengerRollbackCohortStoreUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsCFFindEligiblePageStoreUtils",
    "AdsPromotedObjectTypes",
    "CTMAdsOptimizationStoreUtils",
    "CallOptimizationGoalGating",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if ((e === void 0 && (e = !1), !r("justknobx")._("7208"))) return !1;
      if (e) {
        var t = r("qex")._("134") === !0,
          n = r("gkx")("30187");
        return t || n;
      }
      var o = r("qex")._("168") === !0,
        a = r("gkx")("30188");
      return o || a;
    }
    function s(e, t) {
      var n =
        t != null ? o("AdsCFFindEligiblePageStoreUtils").getPage(t) : null;
      return o("CallOptimizationGoalGating").shouldDefaultForCallOptimization(
        e,
        n,
        r("AdsAPIObjectives").OUTCOME_SALES,
        r("AdCampaignDestination").MESSENGER,
        [],
      );
    }
    function u(e, t) {
      return (
        !o(
          "CTMAdsOptimizationStoreUtils",
        ).getIsPhase2PurchaseConversionsOptimizationEligible(t) && !s(e, t)
      );
    }
    function c(t, n) {
      return u(t, n) && e(!1);
    }
    function d(e, t) {
      return c(e, t)
        ? {
            conversion_location: r("AdsPromotedObjectTypes").PIXEL,
            source: "sales_messenger_rollback",
          }
        : null;
    }
    ((l.isInSalesMessengerReDefaultQE = e),
      (l.isInSalesMessengerRollbackCohort = u),
      (l.maybeApplyMessengerRollback = d));
  },
  98,
);
