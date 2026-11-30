__d(
  "AdsAMLPVDefaultStoreUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsPromotedObjectTypes",
    "AdsSmartDefaultStore",
    "ClickToMessageDestinationTypes",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n,
        o,
        a = r("AdsSmartDefaultStore").get(e).getValue();
      return (n =
        a == null || (o = a.sales) == null
          ? void 0
          : o.find(function (e) {
              return e.source === t;
            })) != null
        ? n
        : null;
    }
    function s(t, n) {
      return e(t, n) != null;
    }
    function u(e, t, n, o, a) {
      return (
        t === r("AdsAPIObjectives").OUTCOME_SALES &&
        e != null &&
        n !== !0 &&
        s(e, o) &&
        a(!1)
      );
    }
    function c(e) {
      return e !== r("AdsPromotedObjectTypes").MOBILE_APP
        ? !1
        : !r("justknobx")._("5753");
    }
    function d(e) {
      return (
        e != null &&
        o("ClickToMessageDestinationTypes").MESSAGING_APP_DESTINATION_TYPES.has(
          e,
        )
      );
    }
    function m(e) {
      return e.isNewCampaign === !0 &&
        e.wasLPVDefaultApplied &&
        e.isLPVDefaultEligible &&
        e.objective === r("AdsAPIObjectives").OUTCOME_SALES &&
        d(e.destinationType) &&
        e.optimizationGoal === r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS
        ? r("AdsAPIOptimizationGoals").CONVERSATIONS
        : null;
    }
    function p(e) {
      return (
        e.isLPVDefaultEligible &&
        e.isNewCampaign !== !0 &&
        (e.destinationType == null ||
          e.destinationType === r("AdCampaignDestination").UNDEFINED) &&
        e.optimizationGoal === r("AdsAPIOptimizationGoals").CONVERSATIONS
      );
    }
    ((l.hasAMDefaultSourceForAccount = s),
      (l.isAMLPVDefaultEligible = u),
      (l.isLPVDefaultBlockedForApp = c),
      (l.isLPVDefaultBlockedForMessagingDestination = d),
      (l.getLPVDefaultCorrectionForMessagingDestination = m),
      (l.shouldWaitForPublishedMessagingDestination = p));
  },
  98,
);
