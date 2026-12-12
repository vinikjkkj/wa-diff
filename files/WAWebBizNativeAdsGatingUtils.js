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
        F(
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
      return r("justknobx")._("3945");
    }
    function p() {
      return !o("WAWebMobilePlatforms").isSMB() || !m()
        ? !1
        : F(
            "wa_native_ads_web_add_media_rollout",
            "wa_native_ads_web_add_media_dummy",
          );
    }
    function _() {
      return F(
        "ctwa_web_native_ads_catalog_media_enabled",
        "ctwa_web_native_ads_catalog_media_enabled_dummy",
      );
    }
    function f() {
      return _() || r("justknobx")._("160");
    }
    function g() {
      return r("justknobx")._("5157") && f();
    }
    function h() {
      return r("justknobx")._("8530");
    }
    function y() {
      return r("justknobx")._("8744");
    }
    function C() {
      return !h() || !(e() || s())
        ? !1
        : F(
            "ctwa_web_native_ads_status_boost_enabled",
            "ctwa_web_native_ads_status_boost_enabled_dummy",
          );
    }
    function b() {
      return r("justknobx")._("7744");
    }
    function v() {
      return r("justknobx")._("7745");
    }
    function S() {
      return !o("WAWebMobilePlatforms").isSMB() || !r("justknobx")._("5914")
        ? !1
        : F(
            "wa_native_ads_web_advertise_badge_enabled",
            "wa_native_ads_web_advertise_badge_dummy_enabled",
          );
    }
    function R() {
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
    function L() {
      return r("justknobx")._("5953");
    }
    function E() {
      return r("justknobx")._("1019");
    }
    function k() {
      return r("justknobx")._("6406");
    }
    function I() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_native_ads_creation_web_hawk_tool_enabled",
        )
      );
    }
    function T() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_native_ads_creation_web_targeting_modal_hawk_tool_enabled",
        )
      );
    }
    function D() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        F(
          "ctwa_smb_h2_2026_ofs_migration_enabled",
          "ctwa_smb_h2_2026_ofs_migration_dummy_enabled",
        )
      );
    }
    function x() {
      return r("justknobx")._("458");
    }
    function $() {
      return r("justknobx")._("5502");
    }
    function P() {
      return o("WAWebABProps").getABPropConfigValue(
        "ctwa_web_native_ads_sabr_enabled",
      );
    }
    function N() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_web_native_ads_sabr_enabled",
        )
      );
    }
    function M() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        (P() ||
          o("WAWebABProps").getABPropConfigValue(
            "ctwa_web_native_ads_budget_recommendation_enabled",
          ))
      );
    }
    function w() {
      return P() || r("justknobx")._("1666");
    }
    function A() {
      var e = o("WAWebABProps")
        .getABPropConfigValue("ctwa_native_ads_inline_notice_modules")
        .split(",");
      return r("WAWebCompactMapString")(e, function (e) {
        return e.trim();
      });
    }
    function F(e, t) {
      var n = o("WAWebABProps").getABPropConfigValue(e),
        r = o("WAWebABProps").getABPropConfigValue(t);
      return n && r;
    }
    ((l.nativeAdsDogfoodEnabled = e),
      (l.nativeAdsWebCreationEnabled = s),
      (l.nativeAdsManagementFirstEnabled = u),
      (l.nativeAdsWebCreationRolloutEnabledNoExposure = c),
      (l.nativeAdsDescriptionLimitErrorEnabled = d),
      (l.nativeAdsWebAddMediaAffordanceKillswitchEnabled = m),
      (l.nativeAdsWebAddMediaAffordanceEnabled = p),
      (l.nativeAdsCatalogMediaSourceEnabled = f),
      (l.nativeAdsCatalogBoostEnabled = g),
      (l.nativeAdsStatusBoostEnabled = h),
      (l.manageAdsCreationEntryTapEnabled = y),
      (l.nativeAdsStatusBoostButtonEnabled = C),
      (l.boostCreationUsesEntryFlowIDEnabled = b),
      (l.boostCreationLogsCatalogEntryPointEnabled = v),
      (l.nativeAdsWebAdvertiseBadgeEnabled = S),
      (l.nativeAdsWebAdvertiseSubcontentTestEnabled = R),
      (l.nativeAdsLiveAdDetailsStatusTextEnabled = L),
      (l.nativeAdsBlockRecreateNonMessagingGoalsEnabled = E),
      (l.nativeAdsWAAAdsIdentityUpsertEnabled = k),
      (l.nativeAdsCreationHawkToolEnabled = I),
      (l.nativeAdsCreationTargetingModalHawkToolEnabled = T),
      (l.nativeAdsOfsForecastEnabled = D),
      (l.sendRunContinuouslyEnabled = x),
      (l.nativeAdsCldrCurrencyFormattingEnabled = $),
      (l.tempSabrQABackdoor = P),
      (l.ctwaSabrEnabled = N),
      (l.ctwaBudgetRecommendationEnabled = M),
      (l.inlineNoticePartitionEnabled = w),
      (l.ctwaInlineNoticeModules = A));
  },
  98,
);
