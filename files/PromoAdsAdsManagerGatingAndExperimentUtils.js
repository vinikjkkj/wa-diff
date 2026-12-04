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
      return r("gkx")("1824");
    }
    function s() {
      return r("gkx")("16608");
    }
    function u() {
      return r("gkx")("17689");
    }
    function c() {
      var e;
      return (e = r("qex")._("3443")) != null ? e : !1;
    }
    function d(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("14140") : r("gkx")("8480")
      );
    }
    function m(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("14140") : r("gkx")("8480")
      );
    }
    function p() {
      return M() ? !1 : r("gkx")("20734");
    }
    function _() {
      return f() || g(!0);
    }
    function f() {
      var e;
      return (e = r("qex")._("4877")) != null ? e : !1;
    }
    function g(e) {
      var t, n;
      return e
        ? (t = r("qex")._("4879")) != null
          ? t
          : !1
        : (n = r("qex")._("4880")) != null
          ? n
          : !1;
    }
    function h() {
      var e;
      return (e = r("qex")._("4072")) != null ? e : !1;
    }
    function y() {
      var e;
      return (e = r("qex")._("3773")) != null ? e : !1;
    }
    function C() {
      return r("gkx")("17087");
    }
    function b() {
      return r("gkx")("24614");
    }
    function v() {
      var e;
      return (e = r("qex")._("5675")) != null ? e : !1;
    }
    function S(e) {
      return (e === void 0 && (e = !1), I(e));
    }
    function R() {
      return r("gkx")("16155");
    }
    function L() {
      return (R(), !1);
    }
    function E() {
      return r("gkx")("23714");
    }
    function k(e) {
      return (e === void 0 && (e = !1), I(e));
    }
    function I(e) {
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
    function T() {
      return r("justknobx")._("2657");
    }
    function D() {
      return r("justknobx")._("1456");
    }
    function x() {
      return r("gkx")("5075");
    }
    function $(e) {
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
    function P(e) {
      return $() ? e : null;
    }
    function N(e) {
      return (
        e === void 0 && (e = !1),
        M() ? !1 : e ? r("gkx")("25300") : r("gkx")("25301")
      );
    }
    function M() {
      return (
        r("IGAdsSensitiveVerticalsUtils").is_pharma_or_sensitive_vertical ||
        r("IGAdsSensitiveVerticalsUtils").is_luxury_vertical
      );
    }
    function w(e) {
      return (
        (o("AdsAdgroupUtils").isPartnershipAd(e) ||
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.facebook_branded_content.sponsor_page_id.get(e) != null) &&
        M()
      );
    }
    ((l.isPharmaHoldout = e),
      (l.isPromoAdsUpsellGuidanceGKEnabled = s),
      (l.isEmailCaptureUpsellGuidanceGKEnabled = u),
      (l.isEmailCaptureUpsellGuidanceQEEnabled = c),
      (l.isAdsManagerPreviewEnabledForReelsTextOverlayPromo = d),
      (l.isAdsManagerPreviewEnabledForReelsInfoChipPromo = m),
      (l.isPromoAdsIgStoriesCTAPreClickExperienceEnabled = p),
      (l.isWACaptureEnabledForAdAccount = _),
      (l.isWACaptureEnabledForAdAccountWithGuidance = g),
      (l.isShopifySyncEnabled = h),
      (l.isPromoAdsAutoSourcedOfferTransparencyEnabled = y),
      (l.isShopifySyncedOfferBAUExpansionAdExEnabled = C),
      (l.isReconBAUExpansionAdExEnabled = b),
      (l.isInPromoCodesOfferUnificationExperimentTestGroup = v),
      (l.isPromoAdsAlwaysOnEnabled = S),
      (l.isPromoAdsAlwaysOnExcludedAccount = R),
      (l.isPromoAdsAlwaysOnAdvanceNoticeEnabled = L),
      (l.isVanillaPromoAlwaysOnNoOffersNewUIEnabled = E),
      (l.isEmailCaptureAlwaysOnEnabled = k),
      (l.shouldShowPromoAdsAlwaysOnNoticeInDuplicationDialog = T),
      (l.shouldHideHelpArticleLinksForV3 = D),
      (l.isPromoAdsSuppressDOIOnEditEnabled = x),
      (l.isCodelessPromoAdsLaunchEnabled = $),
      (l.getCodelessLaunchAdDomain = P),
      (l.isAdsManagerPreviewEnabledForNapcPromoPills = N),
      (l.isSensitiveTierAdvertiser = M),
      (l.isSensitiveTierPartnershipAd = w));
  },
  98,
);
