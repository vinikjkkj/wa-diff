__d(
  "AdsExperimentsLightweightConsolidatedAdvPlusAudiencePlugin",
  [
    "fbt",
    "ix",
    "AdsExperiments2026QEUtils",
    "AdsExperimentsRecommendedTestsRankingUtil",
    "IPB4BImage.react",
    "immutable",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react")),
      d = {
        eligibilityConfig: r("immutable").Map({}),
        getAdObjectLevel: function () {
          return "campaign";
        },
        getName: function () {
          return s._(/*BTDS*/ "");
        },
        getLoggingEntryPoint: function (t) {
          return "LightweightRecommendedTestsABTModal";
        },
        getTestRecommendationConfig: function () {
          return {
            description: s._(/*BTDS*/ ""),
            getUpsellContent: function () {
              return {
                label: s._(/*BTDS*/ ""),
                summary: s._(/*BTDS*/ ""),
                tooltipDescription: s._(/*BTDS*/ ""),
              };
            },
            icon: c.jsx(r("IPB4BImage.react"), { src: u("869765") }),
            name: s._(/*BTDS*/ ""),
            opportunityScore: o("AdsExperimentsRecommendedTestsRankingUtil")
              .ADVANTAGE_PLUS_AUDIENCE_TEST_OPPORTUNITY_SCORE,
          };
        },
        getUnificationName: function () {
          return s._(/*BTDS*/ "");
        },
        isVisibleForAdvertiser: function (t, n) {
          return o(
            "AdsExperiments2026QEUtils",
          ).getIsEligibleForMarSciTestRecommendations();
        },
        key: "CONSOLIDATED_ADVANTAGE_PLUS_AUDIENCE",
        type: "lightweightABTest",
      },
      m = d;
    l.default = m;
  },
  226,
);
