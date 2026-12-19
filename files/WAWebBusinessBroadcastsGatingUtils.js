__d(
  "WAWebBusinessBroadcastsGatingUtils",
  [
    "WAWebABProps",
    "WAWebBizBroadcastProOnboardingStatus",
    "WAWebCoexProductStateStore",
    "WAWebMobilePlatforms",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamEnumBbTierType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set(["ai", "automation", "bbPro"]);
    function s() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "premium_broadcast_smb_capping_enabled",
        ) &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_import_contact",
        )
      );
    }
    function u() {
      return !o("WAWebMobilePlatforms").isSMB() || !d()
        ? !1
        : o("WAWebMobilePlatforms").getMobilePlatform() ===
            o("WAWebMobilePlatforms").PLATFORMS.SMBI
          ? o("WAWebABProps").getABPropConfigValue(
              "smb_business_broadcast_send_web",
            )
          : o("WAWebABProps").getABPropConfigValue(
              "smb_business_broadcast_send_web_smba",
            );
    }
    function c() {
      if (!o("WAWebMobilePlatforms").isSMB()) return !1;
      var e =
        o("WAWebMobilePlatforms").getMobilePlatform() ===
        o("WAWebMobilePlatforms").PLATFORMS.SMBI
          ? o("WAWebABProps").getABPropConfigValue(
              "smb_business_broadcast_send_web_no_exp",
            )
          : o("WAWebABProps").getABPropConfigValue(
              "smb_business_broadcast_send_web_smba_no_exp",
            );
      return e && d();
    }
    function d() {
      return (
        !o(
          "WAWebUserPrefsMultiDevice",
        ).getIsHostedMeAccountFromLocalStorage() || m()
      );
    }
    function m() {
      var t = o("WAWebABProps").getABPropConfigValue(
        "ctwa_coex_state_sync_enabled",
      )
        ? o("WAWebCoexProductStateStore").getCoexProductState()
        : null;
      return t == null ||
        t.isBspHosted ||
        t.surfaces.includes("bspOrInbox") ||
        !t.surfaces.some(function (t) {
          return e.has(t);
        })
        ? !1
        : o("WAWebABProps").getABPropConfigValue(
            "coex_business_broadcast_enabled",
          );
    }
    function p() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_bb_in_thread_insight_metrics_enabled",
      );
    }
    function _() {
      return (
        u() &&
        o("WAWebABProps").getABPropConfigValue(
          "smbw_business_broadcast_duplicate_enabled",
        )
      );
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_recommended_suggested_audience_enabled",
      );
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_suggested_audience_display_order_enabled",
      );
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_status_suggested_audiences_enabled",
      );
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_second_send_suggested_audiences_enabled",
      );
    }
    function C() {
      return (
        u() &&
        o("WAWebABProps").getABPropConfigValue(
          "smbw_bb_send_to_more_audiences_enabled",
        )
      );
    }
    function b(e) {
      return (
        e === void 0 && (e = !1),
        o("WAWebMobilePlatforms").isSMB()
          ? e
            ? o("WAWebABProps").getABPropConfigValue(
                "smb_business_broadcast_pro_enabled_with_exposure",
              )
            : o("WAWebABProps").getABPropConfigValue(
                "smb_business_broadcast_pro_enabled",
              )
          : !1
      );
    }
    function v() {
      return (
        b() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_pro_scheduled_sends_enabled",
        )
      );
    }
    function S() {
      return (
        b() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_pro_campaign_issues_enabled",
        )
      );
    }
    function R() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_biz_broadcasts_catalog_attachment",
      );
    }
    function L() {
      return (
        Math.max(
          0,
          o("WAWebABProps").getABPropConfigValue(
            "smb_web_bb_home_create_from_min_refresh_interval_sec",
            { suppressExposure: !0 },
          ),
        ) * 1e3
      );
    }
    function E() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_biz_broadcasts_contextual_entrypoints",
      );
    }
    function k() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_home_create_from_enabled",
        { suppressExposure: !0 },
      );
    }
    function I() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_web_bb_home_for_you_enabled",
        { suppressExposure: !0 },
      );
    }
    function T() {
      return (
        o(
          "WAWebBizBroadcastProOnboardingStatus",
        ).getBizBroadcastProductTier() ===
          o("WAWebWamEnumBbTierType").BB_TIER_TYPE.PRO && b()
      );
    }
    function D() {
      return T();
    }
    function x() {
      return (
        T() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_pro_account_insights_enabled",
        )
      );
    }
    function $() {
      return (
        T() &&
        o("WAWebABProps").getABPropConfigValue(
          "smb_business_broadcast_pro_home_redesign_enabled",
        )
      );
    }
    ((l.isBizBroadcastContactImportEnabled = s),
      (l.isBizBroadcastSendWebEnabled = u),
      (l.isBizBroadcastSendWebEnabledNoExposure = c),
      (l.isBizBroadcastAllowedForCoexAccount = m),
      (l.isBizBroadcastInThreadInsightMetricsEnabled = p),
      (l.isBizBroadcastDuplicateEnabled = _),
      (l.isBizBroadcastRecommendedSuggestedAudienceEnabled = f),
      (l.isBizBroadcastSuggestedAudienceDisplayOrderEnabled = g),
      (l.isBizBroadcastStatusSuggestedAudiencesEnabled = h),
      (l.isBizBroadcastSecondSendSuggestedAudiencesEnabled = y),
      (l.isBizBroadcastSendToMoreAudiencesEnabled = C),
      (l.isBizBroadcastProEnabled = b),
      (l.isBizBroadcastProScheduledSendsEnabled = v),
      (l.isBizBroadcastProCampaignIssuesEnabled = S),
      (l.isBizBroadcastCatalogAttachmentEnabled = R),
      (l.getBizBroadcastCreateFromMinRefreshIntervalMs = L),
      (l.isBizBroadcastContextualEntrypointsEnabled = E),
      (l.isBizBroadcastCreateFromEnabled = k),
      (l.isBizBroadcastForYouEnabled = I),
      (l.isBizBroadcastProUser = T),
      (l.isBizBroadcastProSmartAudiencesEnabled = D),
      (l.isBizBroadcastProAccountInsightsEnabled = x),
      (l.isBizBroadcastProHomeRedesignEnabled = $));
  },
  98,
);
