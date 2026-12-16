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
        "biz_ai_agent_chat_voice_button_enabled",
      );
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "maiba_meta_ai_fab_nullstate_is_deprecated",
      );
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "smb_biz_ai_hub_chat_type_logging_enabled",
      );
    }
    function h() {
      return (
        o(
          "WAWebBizAiWebDataDownloadsGateModel",
        ).isBizAiWebDataDownloadsGateEnabled() &&
        o("WAWebABProps").getABPropConfigValue("biz_ai_enable_download")
      );
    }
    function y() {
      return r("justknobx")._("5395");
    }
    function C() {
      return r("justknobx")._("2083");
    }
    function b() {
      return o("WAWebABProps").getABPropConfigValue("biz_ai_auto_save_enabled");
    }
    function v() {
      return o(
        "WAWebBizAiWebEditingCoachingGateModel",
      ).isBizAiWebEditingCoachingGateEnabled();
    }
    function S() {
      return r("justknobx")._("3531");
    }
    function R() {
      return !S() && L();
    }
    function L() {
      return o(
        "WAWebBizAiSettingsSyncDeviceCapabilityCommon",
      ).getPrimarySupportsBizAiSettingsSync();
    }
    function E() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_priority_list_item_expire_days",
      );
    }
    var k = 0,
      I = 1,
      T = 2;
    function D() {
      return o("WAWebABProps").getABPropConfigValue(
        "biz_ai_agent_3p_store_links_enabled",
      );
    }
    function x() {
      return D() !== k;
    }
    function $() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_maiba_wass_migration_sending",
        ) === !0
      );
    }
    function P() {
      return (
        o("WAWebABProps").getABPropConfigValue("biz_ai_web_gdrive_enabled") ===
        !0
      );
    }
    function N() {
      return r("justknobx")._("6984");
    }
    function M() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_integration_hub_enabled",
        ) === !0
      );
    }
    function w() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_appointments_enabled",
        ) === !0
      );
    }
    function A() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_enabled",
        ) === !0
      );
    }
    function F() {
      return (
        A() &&
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_checkout_partners_enabled",
        ) === !0
      );
    }
    function O() {
      return r("justknobx")._("8689");
    }
    function B() {
      return r("justknobx")._("8796");
    }
    function W() {
      return (
        o(
          "WAWebBizAiWebOnboardingDeviceCapabilityCommon",
        ).getPrimarySupportsBizAiWebOnboarding() && q()
      );
    }
    function q() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "biz_ai_web_onboarding_notification_dispatch_enabled",
        ) === !0
      );
    }
    function U() {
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
      (l.isAgentChatVoiceNotesEnabled = _),
      (l.isBizAIHubChatNavItemEnabled = f),
      (l.isBizAiHubChatTypeLoggingEnabled = g),
      (l.isBizAIDownloadEnabled = h),
      (l.isBizAiWebAgentChatDisabled = y),
      (l.isBizAIQEClientEnabled = C),
      (l.isAiAgentAutoSaveEnabled = b),
      (l.isAiAgentMessageEditingEnabled = v),
      (l.isSmartComposerAiListsEmergencyDisabled = S),
      (l.isAiListsWebUIEnabled = R),
      (l.isHandoffRemovalTimingSyncEnabled = L),
      (l.getHandoffListExpireDays = E),
      (l.MULTI_WEBSITE_DISABLED = k),
      (l.MULTI_WEBSITE_BRAZIL = I),
      (l.MULTI_WEBSITE_LATAM = T),
      (l.getMultiWebsiteMode = D),
      (l.isMultiWebsiteEnabled = x),
      (l.isMaibaWASSSendingEnabled = $),
      (l.isGoogleDriveEnabled = P),
      (l.isGoogleDriveReconnectDisabled = N),
      (l.isIntegrationHubEnabled = M),
      (l.isAppointmentsEnabled = w),
      (l.isCheckoutEnabled = A),
      (l.isCheckoutPartnersEnabled = F),
      (l.isCheckoutSuggestionActionDisabled = O),
      (l.isAutoSuggestionsModeSyncDisabled = B),
      (l.isWebOnboardingSendToPhoneEnabled = W),
      (l.isWebOnboardingNotificationDispatchEnabled = q),
      (l.isMetaOneDialogPreloadEnabled = U));
  },
  98,
);
