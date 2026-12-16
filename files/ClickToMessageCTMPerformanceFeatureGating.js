__d(
  "ClickToMessageCTMPerformanceFeatureGating",
  [
    "AdCampaignDestination",
    "AdsAPIBidStrategies",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsDefaultIceBreakersDataUtils",
    "AdsGetDefaultIceBreakers",
    "AdsUEditorMessagingDestinationUtils",
    "CTXChatBuilderFeatureGating",
    "ClickToMessageAdCaptionEligibilityUtils",
    "ClickToMessageCTDFeatureGating",
    "ClickToMessageCTWAFeatureGating",
    "WebToMessengerUtils",
    "WebToWhatsappUtils",
    "gkx",
    "isFalsey",
    "isTruthy",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return e !== r("AdCampaignDestination").MESSENGER
        ? !1
        : (t = r("qex")._("6023")) != null
          ? t
          : !1;
    }
    function s(e, t, n, r, a) {
      return (
        d(e, t, n) ||
        c(e, t, n) ||
        o("ClickToMessageCTDFeatureGating").shouldEnableCTDAIGenIcebreakers(
          e,
          t,
        ) ||
        o("ClickToMessageCTWAFeatureGating").isInCTWAAIGenIcebreakersPopulation(
          e,
          t,
          r,
        ) ||
        o("ClickToMessageCTWAFeatureGating").isInCTWAAIGenPrefillPopulation(
          e,
          t,
          r,
        ) ||
        o("WebToWhatsappUtils").isInWTWAAIGenPrefillPopulation(e, a, t, r) ||
        o("WebToMessengerUtils").isInWTMAIGenIcebreakersPopulation(
          e,
          a,
          t,
          r,
        ) ||
        D(e, t)
      );
    }
    function u(e, t, n, r) {
      return (
        d(e, t, null) ||
        o("ClickToMessageCTDFeatureGating").shouldEnableCTDAIGenIcebreakers(
          e,
          t,
        ) ||
        o("ClickToMessageCTWAFeatureGating").shouldEnableCTWAAIGenIcebreakers(
          e,
          t,
          n,
        ) ||
        o("ClickToMessageCTWAFeatureGating").shouldEnableCTWAAIGenPrefill(
          e,
          t,
          n,
        ) ||
        o("WebToWhatsappUtils").shouldEnableWTWAAIGenPrefill(e, r, t, n) ||
        o("WebToMessengerUtils").shouldEnableWTMAIGenIcebreakers(e, r, t, n) ||
        D(e, t)
      );
    }
    function c(e, t, n) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isCTM(
          o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(e),
        ) &&
        r("isTruthy")(n) &&
        o(
          "ClickToMessageAdCaptionEligibilityUtils",
        ).isAdCaptionEligibleForAIGen(t)
      );
    }
    function d(e, t, n) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isCTM(
          o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(e),
        ) &&
        o(
          "ClickToMessageAdCaptionEligibilityUtils",
        ).isAdCaptionEligibleForAIGen(t) &&
        r("isFalsey")(n)
      );
    }
    function m() {
      var e;
      return (e = r("qex")._("1890")) != null ? e : !1;
    }
    function p() {
      var e;
      return (e = r("qex")._("1890")) != null ? e : !1;
    }
    function _(e) {
      return o("AdsUEditorMessagingDestinationUtils").isCTM(
        o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(e),
      );
    }
    function f() {
      return r("gkx")("758");
    }
    function g(e) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isCTM(e) ||
        o("AdsUEditorMessagingDestinationUtils").isMultiDestination(e)
      );
    }
    function h() {
      return r("gkx")("5448");
    }
    function y(e) {
      return r("isFalsey")(e) ? !1 : r("gkx")("801");
    }
    function C(e, t, n, o, a, i) {
      return r("isFalsey")(e)
        ? !1
        : t === r("AdCampaignDestination").MESSENGER &&
            n === r("AdsAPIOptimizationGoals").MESSAGING_PURCHASE_CONVERSION &&
            (o === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
              o === r("AdsAPIObjectives").OUTCOME_SALES) &&
            a === !0 &&
            i === r("AdsAPIBidStrategies").COST_CAP;
    }
    function b(e, t, n) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isCTM(
          o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(e),
        ) ||
        o("CTXChatBuilderFeatureGating").enableMessageTemplateForWTM(
          t,
          e,
          !1,
          n,
        )
      );
    }
    function v(e, t, n, r, a) {
      return a !== void 0
        ? S(e, a, n, r)
        : b(e, n, r) &&
            o("AdsGetDefaultIceBreakers").getInboxFAQs(t).length > 0;
    }
    function S(e, t, n, r) {
      return (
        b(e, n, r) &&
        o("AdsDefaultIceBreakersDataUtils").getInboxFAQsFromPage(t).length > 0
      );
    }
    function R(e, t, n) {
      return o(
        "ClickToMessageAdCaptionEligibilityUtils",
      ).isAdCaptionEligibleForAIGen(t)
        ? o(
            "AdsUEditorMessagingDestinationUtils",
          ).isMultiDestinationWithMessenger(e)
          ? !0
          : o("AdsUEditorMessagingDestinationUtils").isCTM(
              o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(
                e,
              ),
            ) && r("isTruthy")(n)
        : !1;
    }
    function L(e, t, n) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isCTM(
          o("AdsUEditorMessagingDestinationUtils").getMessagingDestination(e),
        ) &&
        o(
          "ClickToMessageAdCaptionEligibilityUtils",
        ).isAdCaptionEligibleForAIGen(t) &&
        r("isTruthy")(n)
      );
    }
    function E(e) {
      switch (e) {
        case r("AdCampaignDestination").MESSENGER:
          return r("justknobx")._("8435");
        case r("AdCampaignDestination").WHATSAPP:
          return r("qex")._("5343") === !0;
        case r("AdCampaignDestination").INSTAGRAM_DIRECT:
          return !0;
        default:
          return (
            o("AdsUEditorMessagingDestinationUtils").isMultiDestination(e) &&
            r("justknobx")._("8435")
          );
      }
    }
    function k(e) {
      return o(
        "AdsUEditorMessagingDestinationUtils",
      ).isGenAINudgeEligibleDestination(e)
        ? r("qex")._("794") === !0
        : !1;
    }
    function I(e) {
      return (
        o(
          "AdsUEditorMessagingDestinationUtils",
        ).isMultiDestinationWithMessenger(e) &&
        !o("AdsUEditorMessagingDestinationUtils").isMessengerAndIGDirect(e)
      );
    }
    function T(e) {
      e === void 0 && (e = !0);
      var t = e ? r("qex")._("3513") : r("qex")._("3102");
      return t === !0;
    }
    function D(e, t) {
      return (
        o("AdsUEditorMessagingDestinationUtils").isMultiDestination(e) &&
        o(
          "ClickToMessageAdCaptionEligibilityUtils",
        ).isAdCaptionEligibleForAIGen(t)
      );
    }
    ((l.enableCTMPersonalizedIcebreakers = e),
      (l.isEligibleForCTXAIGenIcebreakers = s),
      (l.shouldEnableCTXAIGenIcebreakersCreateNew = u),
      (l.isEligibleForCTMAIGenIcebreakersExistingPost = c),
      (l.shouldEnableCTMAIGenIcebreakersCreateNew = d),
      (l.deprecateQuickReplies = m),
      (l.connectYourBotOnIcebreakers = p),
      (l.enableCTMNudge = _),
      (l.enableCTXWrongCTAExistingPostSettingFix = f),
      (l.enablePerformanceBoosterForDestination = g),
      (l.enableSetMessageTemplateInCreateAd = h),
      (l.enableCostCapForPurchaseOptimization = y),
      (l.isEligibleForCostCapPurchaseOptimization = C),
      (l.isEligibleForLeveragingInboxFAQsInAM = v),
      (l.isEligibleForLeveragingInboxFAQsInAMFromPage = S),
      (l.shouldEnableCTMAIGenAutomatedResponses = R),
      (l.shouldEnableCTMAIGenRegeneration = L),
      (l.shouldShowGenAIWelcomeMessage = E),
      (l.shouldEnableGenAINudge = k),
      (l.shouldEnableAMMDNudgeExpansion = I),
      (l.enableCtxRecommendedTemplatePFR = T),
      (l.isEligibleForCTXMDAIGenIcebreakers = D));
  },
  98,
);
