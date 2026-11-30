__d(
  "AdsEventsManagerSequencedConversionsCreationEligibilityUtils",
  [
    "AdCampaignLJORollout",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsPromotedObjectTypes",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.campaignObjective,
        n = e.conversionLocation,
        o = e.performanceGoal;
      if (
        t === r("AdsAPIObjectives").OUTCOME_SALES &&
        n === r("AdsPromotedObjectTypes").PIXEL &&
        o === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
      ) {
        if (r("gkx")("9170")) return r("AdCampaignLJORollout").GA;
        if (r("gkx")("27094")) return r("AdCampaignLJORollout").COHORT_ONE;
        if (r("gkx")("9468")) return r("AdCampaignLJORollout").COHORT_TWO;
        if (r("gkx")("17960")) return r("AdCampaignLJORollout").OPEN_BETA;
        if (r("gkx")("19718")) return r("AdCampaignLJORollout").PRE_BETA;
        if (r("gkx")("16532")) return r("AdCampaignLJORollout").ALPHA_TWO;
      }
      return r("AdCampaignLJORollout").NO_ACCESS;
    }
    function s(t, n, o) {
      var a = e({
        campaignObjective: t,
        conversionLocation: n,
        performanceGoal: o,
      });
      return (
        a === r("AdCampaignLJORollout").COHORT_ONE ||
        a === r("AdCampaignLJORollout").COHORT_TWO
      );
    }
    function u() {
      return (
        r("gkx")("9170") ||
        r("gkx")("17960") ||
        r("gkx")("19718") ||
        r("gkx")("16532") ||
        r("gkx")("27094") ||
        r("gkx")("9468")
      );
    }
    ((l.isSetupEligibleForSequencedEventCreation = e),
      (l.isLJOBetaCohortSetup = s),
      (l.isGKEnabledForSequencedEventCreation = u));
  },
  98,
);
