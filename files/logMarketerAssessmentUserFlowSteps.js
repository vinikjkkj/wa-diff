__d(
  "logMarketerAssessmentUserFlowSteps",
  ["ConversionsAPIMarketerOnboardingFlowAssets", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      if (
        t ===
        String(
          o("ConversionsAPIMarketerOnboardingFlowAssets")
            .ConversionsAPIMarketerOnboardingStepNameEnum.OVERVIEW,
        )
      ) {
        e.markUserFlowEventPoint(
          r("qpl")._(58208472, "3534"),
          "COMPLETE_OVERVIEW",
        );
        return;
      }
      if (
        t ===
        String(
          o("ConversionsAPIMarketerOnboardingFlowAssets")
            .ConversionsAPIMarketerOnboardingStepNameEnum.SELECT_PIXEL,
        )
      ) {
        e.markUserFlowEventPoint(
          r("qpl")._(58208472, "3534"),
          "COMPLETE_SELECT_PIXEL",
        );
        return;
      }
      if (
        t ===
        String(
          o("ConversionsAPIMarketerOnboardingFlowAssets")
            .ConversionsAPIMarketerOnboardingStepNameEnum.REVIEW_SETUP,
        )
      ) {
        e.markUserFlowEventPoint(
          r("qpl")._(58208472, "3534"),
          "COMPLETE_REVIEW_SETUP",
        );
        return;
      }
      if (
        t ===
        String(
          o("ConversionsAPIMarketerOnboardingFlowAssets")
            .ConversionsAPIMarketerOnboardingStepNameEnum.SELECT_EVENTS,
        )
      ) {
        e.markUserFlowEventPoint(
          r("qpl")._(58208472, "3534"),
          "COMPLETE_SELECT_EVENTS",
        );
        return;
      }
      if (
        t ===
        String(
          o("ConversionsAPIMarketerOnboardingFlowAssets")
            .ConversionsAPIMarketerOnboardingStepNameEnum.SELECT_PARAMETERS,
        )
      ) {
        e.markUserFlowEventPoint(
          r("qpl")._(58208472, "3534"),
          "COMPLETE_SELECT_PARAMETERS",
        );
        return;
      }
    }
    l.default = e;
  },
  98,
);
