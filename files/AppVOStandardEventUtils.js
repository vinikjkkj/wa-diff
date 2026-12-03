__d(
  "AppVOStandardEventUtils",
  [
    "AdsAPIBidStrategies",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAppUrlUtils",
    "AdsRecommendationIaaExperimentUtils",
    "IsAppAdUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e == null &&
        t === !1 &&
        o("AdsRecommendationIaaExperimentUtils").shouldEnableIaaRoasGuidance()
        ? []
        : e;
    }
    function s(e) {
      return (
        e.objective === r("AdsAPIObjectives").APP_INSTALLS &&
        e.bid_strategy === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS &&
        (e.daily_budget != null || e.lifetime_budget != null)
      );
    }
    function u(e, t, n) {
      var o, a;
      return (o =
        (a = r("AdsAppUrlUtils").getMobileAppStoreNameFromUrl(e)) != null
          ? a
          : t) != null
        ? o
        : r("AdsAppUrlUtils").getMobileAppStoreNameFromUrl(n);
    }
    function c(e, t, n, o) {
      return (
        t === r("AdsAPIOptimizationGoals").VALUE &&
        r("IsAppAdUtils").isGooglePlayStore(n, o) &&
        e.length > 0 &&
        e.every(function (e) {
          return e != null && s(e);
        })
      );
    }
    function d(e) {
      return e === "Purchase" ? null : 1;
    }
    function m(e) {
      return e.some(function (e) {
        return e === r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS;
      });
    }
    ((l.getAppVOEligibleEvents = e),
      (l.isCboAppRoasGuidanceCampaignGroup = s),
      (l.getCboRoasAppStoreName = u),
      (l.isCboAppRoasDesignEligible = c),
      (l.getClickAttributionWindowResetForStandardEvent = d),
      (l.shouldDisableInAppAdImpressionForCBO = m));
  },
  98,
);
