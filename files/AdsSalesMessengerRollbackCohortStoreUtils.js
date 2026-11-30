__d(
  "AdsSalesMessengerRollbackCohortStoreUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsCFFindEligiblePageStoreUtils",
    "AdsPromotedObjectTypes",
    "CTMAdsOptimizationStoreUtils",
    "CallOptimizationGoalGating",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !1),
        r("justknobx")._("7208")
          ? e
            ? r("qex")._("134") === !0
            : r("qex")._("168") === !0
          : !1
      );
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
