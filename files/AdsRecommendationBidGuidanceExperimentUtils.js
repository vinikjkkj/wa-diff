__d(
  "AdsRecommendationBidGuidanceExperimentUtils",
  [
    "AdsRecommendationsExperimentUtils",
    "AdvertiserGuidanceQEProjectStageUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a) {
      var i = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
          e,
          "ad_account",
          !0,
        ),
        l = i.qeResult,
        s = o(
          "AdsRecommendationsExperimentUtils",
        ).getQEGroupFromCompositeUtilsResult(l);
      if ((s === "test" && !n) || (s === "control" && !r) || s === "null")
        return !1;
      var u = o("AdvertiserGuidanceQEProjectStageUtils").getBoolMaybe(
          e,
          "ad_account",
          t,
        ),
        c = u.shouldRender;
      return (
        t ||
          o("AdvertiserGuidanceQEProjectStageUtils").logToManualLogger(
            e,
            babelHelpers.extends({}, a, { qe_group: s }),
          ),
        c
      );
    }
    l.getBoolMaybeWithBalancePassRate = e;
  },
  98,
);
