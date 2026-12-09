__d(
  "WAWebBizAiAgentGating",
  [
    "WAWebABProps",
    "WAWebBizAiSettingsSyncDeviceCapabilityCommon",
    "WAWebBizAiWebDataDownloadsGateModel",
    "WAWebBizAiWebEditingCoachingGateModel",
    "WAWebBizAiWebOnboardingDeviceCapabilityCommon",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_smb_agents_automatic_reply_enabled",
      );
    }
    function s() {
      return (
        r("justknobx")._("8542") &&
        u(
          o("WAWebABProps").getABPropConfigValue(
            "wabai_thread_sync_fixes_enabled",
          ),
        )
      );
    }
    function u(e) {
      return typeof e == "number" && Number.isInteger(e) && e !== 0;
    }
    function c() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_sc_failure_cache_enabled",
        ) === !0
      );
    }
    function d() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wabai_handoff_to_suggestions_mode",
        ) === !0
      );
    }
    function m() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_suggested_reply_coaching_enabled",
        ) === !0
      );
    }
    function p() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "biz_ai_agent_chat_media_upload_count_limit",
      );
      return e > 0 ? e : null;
    }
    function _() {
      return o("WAWebABProps").getABPropConfigValue(
        "maiba_meta_ai_fab_nullstate_is_deprecated",
      );
    }
    function f() {
      return (
        o(
          "WAWebBizAiWebDataDownloadsGateModel",
        ).isBizAiWebDataDownloadsGateEnabled() &&
        o("WAWebABProps").getABPropConfigValue("biz_ai_enable_download")
      );
    }
    function g() {
      return r("justknobx")._("5395");
    }
    function h() {
      return r("justknobx")._("2083");
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue("biz_ai_auto_save_enabled");
    }
    function C() {
      return o(
        "WAWebBizAiWebEditingCoachingGateModel",
      ).isBizAiWebEditingCoachingGateEnabled();
    }
    function b() {
      return r("justknobx")._("3531");
    }
    function v() {
      return !b() && S();
    }
    function S() {
      return o(
        "WAWebBizAiSettingsSyncDeviceCapabilityCommon",
      ).getPrimarySupportsBizAiSettingsSync();
    }
    function R() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_priority_list_item_expire_days",
      );
    }
    var L = 0,
      E = 1,
      k = 2;
    function I() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_agent_3p_store_links_enabled",
      );
    }
    function T() {
      return I() !== L;
    }
    function D() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_maiba_wass_migration_sending",
        ) === !0
      );
    }
    function x() {
      return (
        o("WAWebABProps").getABPropConfigValue("biz_ai_web_gdrive_enabled") ===
        !0
      );
    }
    function $() {
      return r("justknobx")._("6984");
    }
    function P() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_integration_hub_enabled",
        ) === !0
      );
    }
    function N() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_appointments_enabled",
        ) === !0
      );
    }
    function M() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_enabled",
        ) === !0
      );
    }
    function w() {
      return (
        M() &&
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_partners_enabled",
        ) === !0
      );
    }
    function A() {
      return r("justknobx")._("8689");
    }
    function F() {
      return r("justknobx")._("8796");
    }
    function O() {
      return (
        o(
          "WAWebBizAiWebOnboardingDeviceCapabilityCommon",
        ).getPrimarySupportsBizAiWebOnboarding() && B()
      );
    }
    function B() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_onboarding_notification_dispatch_enabled",
        ) === !0
      );
    }
    function W() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_smb_meta_one_dialog_preload_enabled",
      );
    }
    ((l.isAiAgentAutoReplyEnabled = e),
      (l.isCompanionThreadSyncFixEnabled = s),
      (l.isCompanionThreadSyncAssignmentEnabled = u),
      (l.isSmartComposerFailureCacheEnabled = c),
      (l.isHandoffToSuggestionsEnabled = d),
      (l.isSmartComposerCoachingEnabled = m),
      (l.getBizAiHubMediaUploadCountLimit = p),
      (l.isBizAIHubChatNavItemEnabled = _),
      (l.isBizAIDownloadEnabled = f),
      (l.isBizAiWebAgentChatDisabled = g),
      (l.isBizAIQEClientEnabled = h),
      (l.isAiAgentAutoSaveEnabled = y),
      (l.isAiAgentMessageEditingEnabled = C),
      (l.isSmartComposerAiListsEmergencyDisabled = b),
      (l.isAiListsWebUIEnabled = v),
      (l.isHandoffRemovalTimingSyncEnabled = S),
      (l.getHandoffListExpireDays = R),
      (l.MULTI_WEBSITE_DISABLED = L),
      (l.MULTI_WEBSITE_BRAZIL = E),
      (l.MULTI_WEBSITE_LATAM = k),
      (l.getMultiWebsiteMode = I),
      (l.isMultiWebsiteEnabled = T),
      (l.isMaibaWASSSendingEnabled = D),
      (l.isGoogleDriveEnabled = x),
      (l.isGoogleDriveReconnectDisabled = $),
      (l.isIntegrationHubEnabled = P),
      (l.isAppointmentsEnabled = N),
      (l.isCheckoutEnabled = M),
      (l.isCheckoutPartnersEnabled = w),
      (l.isCheckoutSuggestionActionDisabled = A),
      (l.isAutoSuggestionsModeSyncDisabled = F),
      (l.isWebOnboardingSendToPhoneEnabled = O),
      (l.isWebOnboardingNotificationDispatchEnabled = B),
      (l.isMetaOneDialogPreloadEnabled = W));
  },
  98,
);
