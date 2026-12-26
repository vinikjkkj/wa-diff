__d(
  "PromoAdsAdsManagerGatingAndExperimentUtils",
  [
    "AdsAdgroupRecordAccessors",
    "AdsAdgroupUtils",
    "IGAdsSensitiveVerticalsUtils",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e;
      return (e = r("qex")._("3443")) != null ? e : !1;
    }
    function s(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("14140") : r("gkx")("8480")
      );
    }
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("14140") : r("gkx")("8480")
      );
    }
    function c() {
      return N() ? !1 : r("gkx")("20734");
    }
    function d() {
      return m() || p(!0);
    }
    function m() {
      var e;
      return (e = r("qex")._("4877")) != null ? e : !1;
    }
    function p(e) {
      var t, n;
      return e
        ? (t = r("qex")._("4879")) != null
          ? t
          : !1
        : (n = r("qex")._("4880")) != null
          ? n
          : !1;
    }
    function _() {
      var e;
      return (e = r("qex")._("3773")) != null ? e : !1;
    }
    function f() {
      return r("gkx")("17087");
    }
    function g() {
      return r("gkx")("24614");
    }
    function h() {
      var e;
      return (e = r("qex")._("5675")) != null ? e : !1;
    }
    function y(e) {
      return (e === void 0 && (e = !1), R(e));
    }
    function C() {
      return r("gkx")("16155");
    }
    function b() {
      return (C(), !1);
    }
    function v() {
      return r("gkx")("23714");
    }
    function S(e) {
      return (e === void 0 && (e = !1), R(e));
    }
    function R(e) {
      var t,
        n,
        o = e
          ? (t = r("qex")._("2181")) != null
            ? t
            : !1
          : (n = r("qex")._("2184")) != null
            ? n
            : !1,
        a = e ? r("gkx")("11521") : r("gkx")("12721");
      return o || a;
    }
    function L() {
      var e;
      return (e = r("qex")._("2423")) != null ? e : !1;
    }
    function E() {
      return r("justknobx")._("2657");
    }
    function k() {
      return r("justknobx")._("5187");
    }
    function I() {
      return r("justknobx")._("5199");
    }
    function T() {
      return r("justknobx")._("1456");
    }
    function D() {
      return r("gkx")("5075");
    }
    function x(e) {
      var t, n;
      return (
        e === void 0 && (e = !1),
        e
          ? (t = r("qex")._("6232")) != null
            ? t
            : !1
          : (n = r("qex")._("6233")) != null
            ? n
            : !1
      );
    }
    function $(e) {
      return x() ? e : null;
    }
    function P(e) {
      return (
        e === void 0 && (e = !1),
        N() ? !1 : e ? r("gkx")("25300") : r("gkx")("25301")
      );
    }
    function N() {
      return (
        r("IGAdsSensitiveVerticalsUtils").is_pharma_or_sensitive_vertical ||
        r("IGAdsSensitiveVerticalsUtils").is_luxury_vertical
      );
    }
    function M(e) {
      return (
        (o("AdsAdgroupUtils").isPartnershipAd(e) ||
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.facebook_branded_content.sponsor_page_id.get(e) != null) &&
        N()
      );
    }
    ((l.isEmailCaptureUpsellGuidanceQEEnabled = e),
      (l.isAdsManagerPreviewEnabledForReelsTextOverlayPromo = s),
      (l.isAdsManagerPreviewEnabledForReelsInfoChipPromo = u),
      (l.isPromoAdsIgStoriesCTAPreClickExperienceEnabled = c),
      (l.isWACaptureEnabledForAdAccount = d),
      (l.isWACaptureEnabledForAdAccountWithGuidance = p),
      (l.isPromoAdsAutoSourcedOfferTransparencyEnabled = _),
      (l.isShopifySyncedOfferBAUExpansionAdExEnabled = f),
      (l.isReconBAUExpansionAdExEnabled = g),
      (l.isInPromoCodesOfferUnificationExperimentTestGroup = h),
      (l.isPromoAdsAlwaysOnEnabled = y),
      (l.isPromoAdsAlwaysOnExcludedAccount = C),
      (l.isPromoAdsAlwaysOnAdvanceNoticeEnabled = b),
      (l.isVanillaPromoAlwaysOnNoOffersNewUIEnabled = v),
      (l.isEmailCaptureAlwaysOnEnabled = S),
      (l.isInPromoAdsV3IBT = L),
      (l.shouldShowPromoAdsAlwaysOnNoticeInDuplicationDialog = E),
      (l.shouldLogExposureFromDuplicationNotice = k),
      (l.shouldLogExposureFromDuplicationToast = I),
      (l.shouldHideHelpArticleLinksForV3 = T),
      (l.isPromoAdsSuppressDOIOnEditEnabled = D),
      (l.isCodelessPromoAdsLaunchEnabled = x),
      (l.getCodelessLaunchAdDomain = $),
      (l.isAdsManagerPreviewEnabledForNapcPromoPills = P),
      (l.isSensitiveTierAdvertiser = N),
      (l.isSensitiveTierPartnershipAd = M));
  },
  98,
);
