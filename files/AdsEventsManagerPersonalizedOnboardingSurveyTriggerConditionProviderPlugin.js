__d(
  "AdsEventsManagerPersonalizedOnboardingSurveyTriggerConditionProviderPlugin",
  ["PersonalizedWebOnboardingSteps.flow"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: {
          hasUserCompletedOnboardingSelection: !1,
          isEligibleForSurvey: !1,
          isSurveyTriggered: !1,
          personalizedOnboardingData: {
            businessScopes: {},
            currentStep: r("PersonalizedWebOnboardingSteps.flow")
              .OnboardingTypeSelection,
            eligibleRecommendationsFromFLEX: [],
            isBottomSheetShown: !1,
            isShown: !1,
            recommendationState: null,
            setupGuidanceState: {
              aboutYourBusiness: null,
              adBudget: null,
              cloudProvider: null,
              technicalResources: null,
            },
          },
          timeWhenEnteringIntegrationFlowInMs: null,
          uxFlow: null,
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
