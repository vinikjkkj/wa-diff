__d(
  "AdsCampaignLiveVideoAdsUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsCampaignGroupLVACardUtils",
    "AdsCampaignRecordAccessors",
    "AdsLiveVideoAdCampaignConfigMutators",
    "AdsODAXUtils",
    "AdsPromotedObjectTypes",
    "AdsUEditorLiveVideoAdsConstants",
    "AdsZeroOutcomeBudgetDefaultUtils",
    "DateTime",
    "gkx",
    "isTruthy",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      return r("gkx")("6004");
    }
    function u() {
      return r("justknobx")._("7645");
    }
    function c(e, t) {
      if (e == null) return null;
      var n = o("AdsODAXUtils").maybeTranslateObjectiveByPromotedObjectType(
        e,
        t,
      );
      return n === r("AdsAPIObjectives").APP_INSTALLS
        ? "INSTALL_MOBILE_APP"
        : t === r("AdsPromotedObjectTypes").MOBILE_APP &&
            (n === r("AdsAPIObjectives").LINK_CLICKS ||
              n === r("AdsAPIObjectives").CONVERSIONS)
          ? "USE_MOBILE_APP"
          : null;
    }
    function d() {
      return r("gkx")("12599");
    }
    function m() {
      return r("gkx")("6144") && r("gkx")("7977");
    }
    function p(e) {
      return e === !0 ? !0 : r("gkx")("6144");
    }
    function _(e) {
      return e && r("qex")._("1362") === !0;
    }
    function f(e, t, n, o) {
      return (n && t === !0 && r("qex")._("1702") === !0) || o;
    }
    function g(e) {
      var t, n;
      return (
        f(
          e == null || (t = e.live_video_advertiser_details) == null
            ? void 0
            : t.is_lva_toggle_on,
          e == null || (n = e.live_video_advertiser_details) == null
            ? void 0
            : n.should_default_toggle_on_from_model,
          !0,
          !1,
        ) && s()
      );
    }
    function h(e) {
      var t;
      return (
        g(e) &&
        (e == null || (t = e.live_video_advertiser_details) == null
          ? void 0
          : t.should_default_current_live) === !0
      );
    }
    function y(e) {
      var t;
      return (
        g(e) &&
        (e == null || (t = e.live_video_advertiser_details) == null
          ? void 0
          : t.should_default_scheduled_live) === !0
      );
    }
    function C(e, t, n, a, i, l) {
      if ((l === void 0 && (l = !1), !r("isTruthy")(t) || !r("isTruthy")(n)))
        return !1;
      var u = r("isTruthy")(a) || (r("isTruthy")(l) && s()),
        c = r("DateTime").fromISOString(t, e).toDate().valueOf(),
        d = r("DateTime").fromISOString(n, e).toDate().valueOf(),
        m = d - c,
        p = i
          ? o("AdsUEditorLiveVideoAdsConstants")
              .IG_LVA_OPTIMIZED_SETTINGS_DURATION_HOUR *
            o("AdsUEditorLiveVideoAdsConstants").MS_PER_HOUR
          : o("AdsUEditorLiveVideoAdsConstants")
              .FB_LVA_OPTIMIZED_SETTINGS_DURATION_HOUR *
            o("AdsUEditorLiveVideoAdsConstants").MS_PER_HOUR;
      return u && m <= p;
    }
    function b() {
      return r("gkx")("19316");
    }
    function v() {
      return r("gkx")("20002");
    }
    function S() {
      return r("gkx")("894");
    }
    function R() {
      return S();
    }
    function L() {
      return S() === !1 ? !1 : r("gkx")("20535");
    }
    function E() {
      return S() === !1 ? !1 : r("gkx")("20545");
    }
    function k() {
      return S() === !1 ? !1 : r("gkx")("19085");
    }
    function I() {
      return S() === !1 ? !1 : r("gkx")("20556");
    }
    function T(e) {
      return S() === !1 ? !1 : e ? r("gkx")("15443") : r("gkx")("15656");
    }
    function D() {
      return r("gkx")("12215");
    }
    function x() {
      return r("gkx")("15480");
    }
    function $() {
      return r("gkx")("6144");
    }
    var P = new Set([
      (e = r("AdsAPIObjectives")).LINK_CLICKS,
      e.OUTCOME_ENGAGEMENT,
      e.OUTCOME_LEADS,
      e.OUTCOME_SALES,
    ]);
    function N(e) {
      return e != null && P.has(e);
    }
    function M(e, t) {
      return e === r("AdCampaignDestination").INSTAGRAM_LIVE && N(t);
    }
    function w(e, t, n) {
      var o, a;
      if (
        (n === void 0 && (n = []),
        t != null ||
          n.some(function (e) {
            return B(e.destination_type);
          }))
      )
        return !0;
      var i =
        (o =
          e == null || (a = e.live_video_advertiser_details) == null
            ? void 0
            : a.lva_default_budget) != null
          ? o
          : 0;
      return i === 0 ? !1 : r("gkx")("19966");
    }
    function A(e) {
      var t,
        n,
        r =
          (t =
            e == null || (n = e.live_video_advertiser_details) == null
              ? void 0
              : n.lva_default_budget) != null
            ? t
            : 0;
      if (r === 0) {
        var a, i;
        return Math.round(
          o("AdsZeroOutcomeBudgetDefaultUtils").convertUSDToAccountCurrency(
            (a = e == null ? void 0 : e.account_currency_ratio_to_usd) != null
              ? a
              : 1,
            o("AdsUEditorLiveVideoAdsConstants")
              .LVA_OPTIMIZED_SETTINGS_BUDGET_DEFAULT,
            (i = e == null ? void 0 : e.currency) != null ? i : "USD",
          ),
        );
      } else return r;
    }
    function F(e, t) {
      var n;
      return t == null
        ? r("AdsCampaignRecordAccessors").live_video_ad_campaign_config.delete(
            e,
          )
        : o("AdsLiveVideoAdCampaignConfigMutators").getLiveVideoAdCadence(e) ===
            "MULTIPLE_LIVES"
          ? e
          : o(
                "AdsCampaignGroupLVACardUtils",
              ).isEligibleForCampaignGroupLVACard() &&
              ((n = e.live_video_ad_campaign_config) == null
                ? void 0
                : n.live_video_ad_type) != null &&
              t === "FACEBOOK"
            ? r(
                "AdsCampaignRecordAccessors",
              ).live_video_ad_campaign_config.live_video_ad_type.set(
                "CURRENT_LIVE",
                e,
              )
            : r(
                "AdsCampaignRecordAccessors",
              ).live_video_ad_campaign_config.delete(e);
    }
    function O() {
      return r("qex")._("5308") === !0;
    }
    function B(e) {
      return e === r("AdCampaignDestination").INSTAGRAM_LIVE;
    }
    function W(e, t) {
      return (
        B(e) ||
        (e === r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE &&
          t === "INSTAGRAM_LIVE_VIDEO")
      );
    }
    function q(e) {
      return e ? r("qex")._("4451") === !0 : r("qex")._("5600") === !0;
    }
    ((l.isSLVAEligible = s),
      (l.isSLVACTWAEnabled = u),
      (l.getScheduledLiveVideoAppCallToActionType = c),
      (l.isIGLvaMaxScheduleDurationEnabled = d),
      (l.shouldSilenceDurationTooShortForDailyBudgetErrorForLvaAA = m),
      (l.isLiveVideoGuidanceEnabled = p),
      (l.shouldEnableLVAOptimizedSettings = _),
      (l.shouldApplyLVAOptimizedSettings = f),
      (l.shouldDefaultLVAToggleOnForSLVA = g),
      (l.shouldDefaultCurrentLiveToggleOnForSLVA = h),
      (l.shouldDefaultScheduledLiveToggleOnForSLVA = y),
      (l.isSettingOptimizedForLVA = C),
      (l.getIsInLiveVideoAdSuggestedPostExperiment = b),
      (l.getIsInLiveVideoAdPostDefaultingExperiment = v),
      (l.getIsInstagramLiveVideoEnabled = S),
      (l.getIsRepliesOptimizationIgLvaEnabled = R),
      (l.getIsPostEngagementGoalIgLvaEnabled = L),
      (l.getIsRoasGoalIgLvaEnabled = E),
      (l.getIsCustomizableCTAIgLvaEnabled = k),
      (l.getIsCtdPoGoalIgLvaEnabled = I),
      (l.getShouldDefaultOcPurchaseOptimizationGoalIgLva = T),
      (l.getIsInstagramLiveVideoEnabledWithExposureLogging = D),
      (l.getIsInstagramLiveVideoPartnershipAdsEnabled = x),
      (l.getIsLVAAdAccountL28d = $),
      (l.isSupportedIGLVAObjective = N),
      (l.isInstagramLiveDestinationForObjective = M),
      (l.getShouldDefaultBudgetInL3 = w),
      (l.getLVADefaultBudget = A),
      (l.maybeSetLiveVideoAdType = F),
      (l.isWasLiveAndLiveClipPillEnabled = O),
      (l.isInstagramLiveVideoAd = B),
      (l.isInstagramLiveVideoAdForCreative = W),
      (l.shouldDefaultLiveVideoConversionLocation = q));
  },
  98,
);
