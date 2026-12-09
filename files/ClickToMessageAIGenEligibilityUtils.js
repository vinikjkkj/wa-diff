__d(
  "ClickToMessageAIGenEligibilityUtils",
  [
    "AdCampaignDestination",
    "AdsUEditorMessagingDestinationUtils",
    "ClickToMessageAdCaptionEligibilityUtils",
    "ClickToMessageCTDFeatureGating",
    "ClickToMessageCTMPerformanceFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "WebToMessengerUtils",
    "WebToWhatsappUtils",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a, i) {
      return a === !0
        ? !1
        : o(
            "ClickToMessageCTMPerformanceFeatureGating",
          ).isEligibleForCTMAIGenIcebreakersExistingPost(e, t, n) ||
            o(
              "ClickToMessageCTMPerformanceFeatureGating",
            ).shouldEnableCTMAIGenIcebreakersCreateNew(e, t, n) ||
            o("ClickToMessageCTDFeatureGating").shouldEnableCTDAIGenIcebreakers(
              e,
              t,
            ) ||
            o(
              "ClickToMessageCTWAFeatureGating",
            ).shouldEnableCTWAAIGenIcebreakers(e, t, r) ||
            o("ClickToMessageCTWAFeatureGating").shouldEnableCTWAAIGenPrefill(
              e,
              t,
              r,
            ) ||
            o("WebToWhatsappUtils").shouldEnableWTWAAIGenPrefill(e, i, t, r) ||
            o("WebToMessengerUtils").shouldEnableWTMAIGenIcebreakers(
              e,
              i,
              t,
              r,
            ) ||
            o(
              "ClickToMessageCTMPerformanceFeatureGating",
            ).isEligibleForCTXMDAIGenIcebreakers(e, t);
    }
    function s() {
      return r("qex")._("4214") === !0;
    }
    function u() {
      return r("justknobx")._("8435");
    }
    function c(e, t, n) {
      if (
        n === !0 ||
        !o(
          "ClickToMessageAdCaptionEligibilityUtils",
        ).isAdCaptionEligibleForAIGen(t)
      )
        return !1;
      switch (e) {
        case r("AdCampaignDestination").INSTAGRAM_DIRECT:
          return !0;
        case r("AdCampaignDestination").WHATSAPP:
          return s();
        case r("AdCampaignDestination").MESSENGER:
          return u();
        default:
          return o("AdsUEditorMessagingDestinationUtils").isMultiDestination(e)
            ? u()
            : !1;
      }
    }
    function d(e, t) {
      return o(
        "ClickToMessageAdCaptionEligibilityUtils",
      ).isAdCaptionEligibleForAIGen(t)
        ? o("ClickToMessageCTMPerformanceFeatureGating").shouldEnableGenAINudge(
            e,
          )
        : !1;
    }
    ((l.isAdCaptionEligibleForAIGen = o(
      "ClickToMessageAdCaptionEligibilityUtils",
    ).isAdCaptionEligibleForAIGen),
      (l.shouldEnableAIGenIcebreakers = e),
      (l.shouldEnableAIGenWelcomeMessage = c),
      (l.isGenAINudgeEligible = d));
  },
  98,
);
