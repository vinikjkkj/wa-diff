__d(
  "AdsExperimentsLightweightValueOptimizationGoalPlugin",
  [
    "fbt",
    "AdsAccountUtils",
    "AdsExperimentsLightweightTestEligibilityErrorMessagesUtils",
    "AdsExperimentsLightweightTestMutationUtils",
    "AdsExperimentsLightweightValueOptimizationGoalStrings",
    "AdsExperimentsVOABTestExperimentUtils",
    "AdsValueOptimizationUtils",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        getAdObjectLevel: function () {
          return "ad_set";
        },
        eligibilityConfig: r("immutable").Map({
          invalid_objective: {
            errorMessage: function () {
              return o(
                "AdsValueOptimizationUtils",
              ).getObjectiveCompatibilityErrorMessageForValueOptimizationGoalABTest(
                { featureName: e.getName() },
              );
            },
            getIneligibleData: function (t) {
              var e,
                n = (e = t.campaignGroup) == null ? void 0 : e.objective;
              if (
                n != null &&
                o(
                  "AdsValueOptimizationUtils",
                ).getInvalidObjectiveErrorForValueOptimizationGoalABTest(n) !=
                  null
              ) {
                var r;
                return {
                  campaignGroupID:
                    (r = t.campaignGroup) == null ? void 0 : r.id,
                };
              }
            },
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
          opt_in_l2_recommendation: {
            errorMessage: o(
              "AdsExperimentsLightweightTestEligibilityErrorMessagesUtils",
            ).getOptInL2TestErrorMessage,
            getIneligibleData: o("AdsValueOptimizationUtils")
              .isPerformanceGoalNotEligibleForVoABTest,
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
          campaign_already_published: {
            errorMessage: function () {
              return s._(/*BTDS*/ "");
            },
            getIneligibleData: function (t, n) {
              var e;
              if (n.isPostPublishRecheck !== !0) {
                var r =
                  (e = t.campaignGroup) == null ? void 0 : e.effective_status;
                if (r != null) {
                  var o;
                  return {
                    campaignGroupID:
                      (o = t.campaignGroup) == null ? void 0 : o.id,
                  };
                }
              }
            },
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
          invalid_conversion_location: {
            errorMessage: function () {
              return s._(/*BTDS*/ "");
            },
            getIneligibleData: o("AdsValueOptimizationUtils")
              .isConversionLocationNotEligibleForVoABTest,
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
          non_purchase_conversion_event: {
            errorMessage: function () {
              return s._(/*BTDS*/ "");
            },
            getIneligibleData: o("AdsValueOptimizationUtils")
              .isConversionEventNotEligibleForVoABTest,
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
          low_trust_tier: {
            errorMessage: function () {
              return s._(/*BTDS*/ "");
            },
            getIneligibleData: function (t, n) {
              var e = n.adAccount;
              if (e != null) {
                var o = r("AdsAccountUtils").hasCapability(
                    e,
                    "ADS_TRUST_TIER_0_FULL",
                  ),
                  a = r("AdsAccountUtils").hasCapability(e, "ADS_TRUST_TIER_1");
                if (o || a) {
                  var i;
                  return {
                    campaignGroupID:
                      (i = t.campaignGroup) == null ? void 0 : i.id,
                  };
                }
              }
            },
            isRecoverable: !1,
            isPublishOnlyCheck: !1,
          },
        }),
        getEntryDescriptionContent: function () {
          return o("AdsExperimentsLightweightValueOptimizationGoalStrings")
            .VALUE_OPTIMIZATION_GOAL_ENTRY_DESCRIPTION;
        },
        getEntryLabelContentOverride: o(
          "AdsExperimentsLightweightValueOptimizationGoalStrings",
        ).getValueOptimizationGoalEntryLabel,
        getLoggingEntryPoint: function () {
          return "LightweightCheckboxValueOptimizationGoal";
        },
        getTestDetailsGuidance: function () {
          return {
            body: o("AdsExperimentsLightweightValueOptimizationGoalStrings")
              .VALUE_OPTIMIZATION_GOAL_TEST_DETAILS_GUIDANCE_BODY,
            heading: o("AdsExperimentsLightweightValueOptimizationGoalStrings")
              .VALUE_OPTIMIZATION_GOAL_TEST_DETAILS_GUIDANCE_HEADING,
          };
        },
        hasOptInUXSupportForAdObjectTestRecovery: !0,
        shouldHideEntrypointTooltip: !0,
        shouldRestoreOriginalWinnerBudget: !0,
        shouldShowAutoAdoptWinner: !0,
        shouldShowDetailThumbnails: !0,
        isVisibleForAdvertiser: function (t, n) {
          return o(
            "AdsExperimentsVOABTestExperimentUtils",
          ).getIsInVOABTestGroup();
        },
        key: "VALUE_OPTIMIZATION_GOAL",
        mutationConfig: {
          getDuplicateCopyMutationOptions: function (t) {
            return o(
              "AdsExperimentsLightweightTestMutationUtils",
            ).getLightweightCampaignMutationOptions(
              t,
              "CONVERT_TO_VALUE_OPTIMIZATION_GOAL",
            );
          },
          hasClientSideMutation: function () {
            return !1;
          },
        },
        getName: function () {
          return o("AdsExperimentsLightweightValueOptimizationGoalStrings")
            .VALUE_OPTIMIZATION_GOAL_NAME;
        },
        type: "lightweightABTest",
      },
      u = e;
    l.default = u;
  },
  226,
);
