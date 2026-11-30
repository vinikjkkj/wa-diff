__d(
  "adsUEditorGetShouldEnableAutoflowByDefaultSelector",
  [
    "AdsAPlusCStickyOptOutUtils",
    "AdsCreativeEnrollmentDefaultOnUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "AdsUEditorIsEligibleForAutoflowLiteDefaultOnSelectors",
    "adsAutoflowStickyOptInLOSelector",
    "adsCreateSelector",
    "adsCreateThunkSelector",
    "adsUEditorCreativeFeaturesEligibilitySelector",
    "adsUEditorGetShouldEnableStandardEnhancementsByMLRecommendationSelector",
    "adsUEditorUnifiedAPlusCInitOptInStatusRawSelectFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { shouldOptIn: !1, optInSource: "DEFAULT" },
      s = { shouldOptIn: !0, optInSource: "DEFAULT" },
      u = r("adsCreateThunkSelector")(
        r("adsCreateSelector")(
          [
            r("adsAutoflowStickyOptInLOSelector"),
            o("AdsUEditorIsEligibleForAutoflowLiteDefaultOnSelectors")
              .adsUEditorIsEligibleForAutoflowLiteDefaultOnSelector,
            r(
              "adsUEditorGetShouldEnableStandardEnhancementsByMLRecommendationSelector",
            ),
            r("adsUEditorCreativeFeaturesEligibilitySelector"),
          ],
          function (n, r, a, i) {
            return o("adsUEditorUnifiedAPlusCInitOptInStatusRawSelectFunc")
              .overrideWithSalesSegmentationDefaultOn(n, r)
              .mapValue(function (e) {
                return o(
                  "adsUEditorUnifiedAPlusCInitOptInStatusRawSelectFunc",
                ).overrideWithPersonalizedRecommendation(e, a);
              })
              .mapValue(function (e) {
                if (
                  !o(
                    "AdsGovernedCreativeFeaturesMutators",
                  ).isCreativeEnrollmentGovernanceEnabled()
                )
                  return e;
                var t = i.getValue();
                return o(
                  "AdsCreativeEnrollmentDefaultOnUtils",
                ).applyCreativeEnrollmentDefaultOnEligibility(
                  e,
                  t == null
                    ? null
                    : o(
                        "AdsCreativeEnrollmentDefaultOnUtils",
                      ).getCreativeEnrollmentDefaultOnEligibility(
                        t,
                        "standard_enhancements",
                      ),
                );
              })
              .mapValue(function (e) {
                return e.shouldOptIn &&
                  o("AdsAPlusCStickyOptOutUtils").isAPlusCFeatureStickyOptedOut(
                    "standard_enhancements",
                  )
                  ? { shouldOptIn: !1, optInSource: "STICKY" }
                  : e;
              })
              .mapValue(function (t) {
                return t.shouldOptIn &&
                  t.optInSource === "DEFAULT" &&
                  o(
                    "AdsAPlusCStickyOptOutUtils",
                  ).getAPlusCFeatureConsecutiveOptOutCount(
                    "standard_enhancements",
                  ) >= 2
                  ? e
                  : t;
              });
          },
          { name: i.id },
        ),
      );
    ((l.AUTOFLOW_OPT_OUT_DEFAULT_STATUS = e),
      (l.AUTOFLOW_OPT_IN_DEFAULT_STATUS = s),
      (l.adsUEditorGetShouldEnableAutoflowByDefaultSelector = u));
  },
  98,
);
