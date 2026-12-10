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
      return o("WAWebABProps").getABPropConfigValue(
        "smb_biz_ai_hub_chat_type_logging_enabled",
      );
    }
    function g() {
      return (
        o(
          "WAWebBizAiWebDataDownloadsGateModel",
        ).isBizAiWebDataDownloadsGateEnabled() &&
        o("WAWebABProps").getABPropConfigValue("biz_ai_enable_download")
      );
    }
    function h() {
      return r("justknobx")._("5395");
    }
    function y() {
      return r("justknobx")._("2083");
    }
    function C() {
      return o("WAWebABProps").getABPropConfigValue("biz_ai_auto_save_enabled");
    }
    function b() {
      return o(
        "WAWebBizAiWebEditingCoachingGateModel",
      ).isBizAiWebEditingCoachingGateEnabled();
    }
    function v() {
      return r("justknobx")._("3531");
    }
    function S() {
      return !v() && R();
    }
    function R() {
      return o(
        "WAWebBizAiSettingsSyncDeviceCapabilityCommon",
      ).getPrimarySupportsBizAiSettingsSync();
    }
    function L() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_priority_list_item_expire_days",
      );
    }
    var E = 0,
      k = 1,
      I = 2;
    function T() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_agent_3p_store_links_enabled",
      );
    }
    function D() {
      return T() !== E;
    }
    function x() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_maiba_wass_migration_sending",
        ) === !0
      );
    }
    function $() {
      return (
        o("WAWebABProps").getABPropConfigValue("biz_ai_web_gdrive_enabled") ===
        !0
      );
    }
    function P() {
      return r("justknobx")._("6984");
    }
    function N() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_integration_hub_enabled",
        ) === !0
      );
    }
    function M() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_appointments_enabled",
        ) === !0
      );
    }
    function w() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_enabled",
        ) === !0
      );
    }
    function A() {
      return (
        w() &&
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_partners_enabled",
        ) === !0
      );
    }
    function F() {
      return r("justknobx")._("8689");
    }
    function O() {
      return r("justknobx")._("8796");
    }
    function B() {
      return (
        o(
          "WAWebBizAiWebOnboardingDeviceCapabilityCommon",
        ).getPrimarySupportsBizAiWebOnboarding() && W()
      );
    }
    function W() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_onboarding_notification_dispatch_enabled",
        ) === !0
      );
    }
    function q() {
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
      (l.isBizAiHubChatTypeLoggingEnabled = f),
      (l.isBizAIDownloadEnabled = g),
      (l.isBizAiWebAgentChatDisabled = h),
      (l.isBizAIQEClientEnabled = y),
      (l.isAiAgentAutoSaveEnabled = C),
      (l.isAiAgentMessageEditingEnabled = b),
      (l.isSmartComposerAiListsEmergencyDisabled = v),
      (l.isAiListsWebUIEnabled = S),
      (l.isHandoffRemovalTimingSyncEnabled = R),
      (l.getHandoffListExpireDays = L),
      (l.MULTI_WEBSITE_DISABLED = E),
      (l.MULTI_WEBSITE_BRAZIL = k),
      (l.MULTI_WEBSITE_LATAM = I),
      (l.getMultiWebsiteMode = T),
      (l.isMultiWebsiteEnabled = D),
      (l.isMaibaWASSSendingEnabled = x),
      (l.isGoogleDriveEnabled = $),
      (l.isGoogleDriveReconnectDisabled = P),
      (l.isIntegrationHubEnabled = N),
      (l.isAppointmentsEnabled = M),
      (l.isCheckoutEnabled = w),
      (l.isCheckoutPartnersEnabled = A),
      (l.isCheckoutSuggestionActionDisabled = F),
      (l.isAutoSuggestionsModeSyncDisabled = O),
      (l.isWebOnboardingSendToPhoneEnabled = B),
      (l.isWebOnboardingNotificationDispatchEnabled = W),
      (l.isMetaOneDialogPreloadEnabled = q));
  },
  98,
);
