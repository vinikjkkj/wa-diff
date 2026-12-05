__d(
  "WAWebBizNativeAdsGatingUtils",
  [
    "WAWebABProps",
    "WAWebCompactMapString",
    "WAWebMobilePlatforms",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_native_ads_creation_web_enabled",
        )
      );
    }
    function s() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        W(
          "wa_native_ads_web_creation_rollout",
          "wa_native_ads_web_creation_dummy",
        )
      );
    }
    function u() {
      if (!o("WAWebMobilePlatforms").isSMB()) return !1;
      var e = o("WAWebABProps").getABPropConfigValue(
          "wa_native_ads_web_management_first_enabled",
        ),
        t = o("WAWebABProps").getABPropConfigValue(
          "wa_native_ads_web_management_first_dummy",
        );
      return (e && t) || r("justknobx")._("9012");
    }
    function c() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_native_ads_web_creation_rollout_no_exposure",
        )
      );
    }
    function d() {
      return r("justknobx")._("6068");
    }
    function m() {
      return r("justknobx")._("6913");
    }
    function p() {
      return r("justknobx")._("3945");
    }
    function _() {
      return !o("WAWebMobilePlatforms").isSMB() || !p()
        ? !1
        : W(
            "wa_native_ads_web_add_media_rollout",
            "wa_native_ads_web_add_media_dummy",
          );
    }
    function f() {
      return W(
        "ctwa_web_native_ads_catalog_media_enabled",
        "ctwa_web_native_ads_catalog_media_enabled_dummy",
      );
    }
    function g() {
      return f() || r("justknobx")._("160");
    }
    function h() {
      return r("justknobx")._("5157") && g();
    }
    function y() {
      return r("justknobx")._("8530");
    }
    function C() {
      return r("justknobx")._("8744");
    }
    function b() {
      return !y() || !(e() || s())
        ? !1
        : W(
            "ctwa_web_native_ads_status_boost_enabled",
            "ctwa_web_native_ads_status_boost_enabled_dummy",
          );
    }
    function v() {
      return r("justknobx")._("7744");
    }
    function S() {
      return r("justknobx")._("7745");
    }
    function R() {
      return !o("WAWebMobilePlatforms").isSMB() || !r("justknobx")._("5914")
        ? !1
        : W(
            "wa_native_ads_web_advertise_badge_enabled",
            "wa_native_ads_web_advertise_badge_dummy_enabled",
          );
    }
    function L() {
      if (!o("WAWebMobilePlatforms").isSMB() || !r("justknobx")._("7211"))
        return !1;
      var e = o("WAWebABProps").getABPropConfigValue(
          "wa_native_ads_web_advertise_subcontent_variant",
        ),
        t = o("WAWebABProps").getABPropConfigValue(
          "wa_native_ads_web_advertise_subcontent_dummy_variant",
        );
      return t > 0 && e === 1;
    }
    function E() {
      return r("justknobx")._("5953");
    }
    function k() {
      return r("justknobx")._("5312");
    }
    function I() {
      return r("justknobx")._("1019");
    }
    function T() {
      return r("justknobx")._("6091");
    }
    function D() {
      return r("justknobx")._("6406");
    }
    function x() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_native_ads_creation_web_hawk_tool_enabled",
        )
      );
    }
    function $() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_native_ads_creation_web_targeting_modal_hawk_tool_enabled",
        )
      );
    }
    function P() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        W(
          "ctwa_smb_h2_2026_ofs_migration_enabled",
          "ctwa_smb_h2_2026_ofs_migration_dummy_enabled",
        )
      );
    }
    function N() {
      return r("justknobx")._("458");
    }
    function M() {
      return r("justknobx")._("5502");
    }
    function w() {
      return o("WAWebABProps").getABPropConfigValue(
        "ctwa_web_native_ads_sabr_enabled",
      );
    }
    function A() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_web_native_ads_sabr_enabled",
        )
      );
    }
    function F() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        (w() ||
          o("WAWebABProps").getABPropConfigValue(
            "ctwa_web_native_ads_budget_recommendation_enabled",
          ))
      );
    }
    function O() {
      return w() || r("justknobx")._("1666");
    }
    function B() {
      var e = o("WAWebABProps")
        .getABPropConfigValue("ctwa_native_ads_inline_notice_modules")
        .split(",");
      return r("WAWebCompactMapString")(e, function (e) {
        return e.trim();
      });
    }
    function W(e, t) {
      var n = o("WAWebABProps").getABPropConfigValue(e),
        r = o("WAWebABProps").getABPropConfigValue(t);
      return n && r;
    }
    ((l.nativeAdsDogfoodEnabled = e),
      (l.nativeAdsWebCreationEnabled = s),
      (l.nativeAdsManagementFirstEnabled = u),
      (l.nativeAdsWebCreationRolloutEnabledNoExposure = c),
      (l.nativeAdsDescriptionLimitErrorEnabled = d),
      (l.nativeAdsPreviewWAAdsIdentityProfileEnabled = m),
      (l.nativeAdsWebAddMediaAffordanceKillswitchEnabled = p),
      (l.nativeAdsWebAddMediaAffordanceEnabled = _),
      (l.nativeAdsCatalogMediaSourceEnabled = g),
      (l.nativeAdsCatalogBoostEnabled = h),
      (l.nativeAdsStatusBoostEnabled = y),
      (l.manageAdsCreationEntryTapEnabled = C),
      (l.nativeAdsStatusBoostButtonEnabled = b),
      (l.boostCreationUsesEntryFlowIDEnabled = v),
      (l.boostCreationLogsCatalogEntryPointEnabled = S),
      (l.nativeAdsWebAdvertiseBadgeEnabled = R),
      (l.nativeAdsWebAdvertiseSubcontentTestEnabled = L),
      (l.nativeAdsLiveAdDetailsStatusTextEnabled = E),
      (l.nativeAdsHideViewResultsWhenDetailsOpenEnabled = k),
      (l.nativeAdsBlockRecreateNonMessagingGoalsEnabled = I),
      (l.nativeAdsStackAwareManageAdsNavigationEnabled = T),
      (l.nativeAdsWAAAdsIdentityUpsertEnabled = D),
      (l.nativeAdsCreationHawkToolEnabled = x),
      (l.nativeAdsCreationTargetingModalHawkToolEnabled = $),
      (l.nativeAdsOfsForecastEnabled = P),
      (l.sendRunContinuouslyEnabled = N),
      (l.nativeAdsCldrCurrencyFormattingEnabled = M),
      (l.tempSabrQABackdoor = w),
      (l.ctwaSabrEnabled = A),
      (l.ctwaBudgetRecommendationEnabled = F),
      (l.inlineNoticePartitionEnabled = O),
      (l.ctwaInlineNoticeModules = B));
  },
  98,
);
