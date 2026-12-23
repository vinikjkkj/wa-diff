__d(
  "WAWebNux",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    var e = {
      SAFARI_LIMITED_SUPPORT: "safari_limited_support",
      EPHEMERAL: "ephemeral",
      EPHEMERAL_VIEW_ONCE: "ephemeral_view_once",
      EPHEMERAL_VIEW_ONCE_RECEIVER: "ephemeral_view_once_receiver",
      COMMUNITY: "community",
      COMMUNITY_HOME: "community_home",
      STATUS_QUICK_REPLIES: "status_quick_replies",
      EMAIL_INVITE_NEW_BADGE: "email_invite_new_badge",
      KEEP_IN_CHAT: "keep_in_chat",
      CHAT_ASSIGNMENT: "chat_assignment",
      TOOLTIP_AD_CREATION: "tooltip_ad_creation",
      CTWA_WAMO_UNKNOWN_AGE_HINT: "ctwa_wamo_unknown_age_hint",
      DESKTOP_UPSELL: "desktop_upsell",
      FORWARD_MEDIA_WITH_CAPTION: "forward_media_with_caption",
      ORDER_REQUEST_EDUCATION: "order_request_education",
      NEWSLETTER_MULTI_ADMIN: "newsletter_multi_admin",
      SUPPORT_AI: "support_ai",
      TOOLTIP_STATUS_ENTRY_POINT: "tooltip_status_entry_point",
      CAPI_GROUP_ABOUT_MODAL: "capi_group_about_modal",
      STATUS_PRIVATE_MENTIONS: "status_private_mentions",
      MESSAGE_LABEL_DEPRECATION_MIGRATED_PERMANENT:
        "message_label_deprecation_migrated_permanent",
      CAG_EVENTS_AWARENESS_BANNER: "cag_events_awareness_banner",
      ADD_TO_LISTS: "add_to_lists",
      SMB_LISTS_INTRO: "smb_lists_intro",
      WEB_UI_REFRESH: "web_ui_refresh",
      DO_AUTOMATIC_LABEL: "do_automatic_label",
      AE_ONBOARDING: "ae_onboarding",
      AE_ONBOARDING_LISTS_HOME: "ae_onboarding_lists_home",
      AE_ONBOARDING_NOT_NOW: "ae_onboarding_not_now",
      META_AI_CTA_BANNER: "meta_ai_cta_banner",
      FEEDBACK_INTRO: "feedback_intro",
      NEWSLETTER_QUESTIONS_RESPONSE_PRIVACY_BANNER:
        "newsletter_questions_response_privacy_banner",
      NEWSLETTER_QUESTIONS_PRIVACY_BANNER:
        "newsletter_questions_privacy_banner",
      BUSINESS_BROADCAST_AUDIENCE_UPLOAD: "business_broadcast_audience_upload",
      NOTIFICATION_GRANULARITY_AWARENESS_BANNER:
        "notification_granularity_awareness_banner",
      BRAZIL_CONTACTS_RESTRICTION_BANNER: "brazil_contacts_restriction_banner",
      WEB_CALLING_SHARED_NUX: "web_calling_shared_nux",
      WEB_CALLING_NAV_NUX: "web_calling_nav_nux",
      WEB_CALLING_EFFECTS_NUX: "web_calling_effects_nux",
      NEWSLETTER_ADMIN_PROFILES_BANNER: "newsletter_admin_profiles_banner",
      NEWSLETTER_ADMIN_NOTIFICATION_SETTINGS_BANNER:
        "newsletter_admin_notification_settings_banner",
      BUSINESS_BROADCAST_CHAT_LIST_UPSELL:
        "business_broadcast_chat_list_upsell",
      BUSINESS_BROADCAST_HOME_UPSELL: "business_broadcast_home_upsell",
      BUSINESS_BROADCAST_GENAI_TOOLTIP: "business_broadcast_genai_tooltip",
      EPHEMERAL_AFTER_READ: "ephemeral_after_read",
      BUSINESS_AI_TOOLS_NUX: "business_ai_tools_nux",
      CUSTOMER_MANAGER_INTRO: "customer_manager_intro",
      CUSTOMER_MANAGER_SUGGESTED_UNREAD_CHATS:
        "customer_manager_suggested_unread_chats",
      CUSTOMER_MANAGER_SUGGESTED_PIPELINE_VIEW:
        "customer_manager_suggested_pipeline_view",
      CUSTOMER_MANAGER_SUGGESTED_LEAD_STAGES:
        "customer_manager_suggested_lead_stages",
      CONTACT_INFO_FIELDS_INTRO: "contact_info_fields_intro",
      NEWSLETTER_STATUS_INTRO: "newsletter_status_intro",
      NEWSLETTER_STATUS_ADD_TOOLTIP: "newsletter_status_add_tooltip",
      NOTIFICATIONS_OPT_IN: "notifications_opt_in",
      NCT_CAPPING_SUBSCRIPTION_TOAST: "nct_capping_subscription_toast",
      BUSINESS_AI_MESSAGE_EDITING_DISCOVERY_TOOLTIP:
        "business_ai_message_editing_discovery_tooltip",
      BUSINESS_ADVERTISE_ENTRY_POINT: "business_advertise_entry_point",
      CALL_SUMMARIES_TOOLS_ENTRY_POINT: "call_summaries_tools_entry_point",
      CALLS_TAB_NOTIFICATIONS_OFF_BANNER: "calls_tab_notifications_off_banner",
      TEE_CHAT_NOT_AVAILABLE_ON_WEB: "tee_chat_not_available_on_web",
      CALLS_TAB_PERMISSIONS_OFF_BANNER: "calls_tab_permissions_off_banner",
      STATUS_RESHARE_INTRO: "status_reshare_intro",
      CALL_SCREENING_INTRO: "call_screening_intro",
      POST_CALL_NOTIFICATIONS_UPSELL: "post_call_notifications_upsell",
      WEB_LAB_WELCOME: "web_lab_welcome",
      SHARABLE_EVENTS_ONBOARDING_CHAT: "sharable_events_onboarding_chat",
      SHARABLE_EVENTS_ONBOARDING_GENERIC: "sharable_events_onboarding_generic",
      SHARABLE_SCHEDULED_CALL_ONBOARDING_CHAT:
        "sharable_scheduled_call_onboarding_chat",
      SHARABLE_SCHEDULED_CALL_ONBOARDING_GENERIC:
        "sharable_scheduled_call_onboarding_generic",
      WEB_SHARABLE_EVENTS_NAV_NUX: "web_sharable_events_nav_nux",
      WEB_POWER_ADMIN_HUB_NAV_NUX: "web_power_admin_hub_nav_nux",
      NEW_CALL_LINK_AWARENESS_PROMO: "new_call_link_awareness_promo",
      HD_DOWNLOAD_AUTO_QUALITY: "hd_download_auto_quality",
    };
    function l(e) {
      return "community_admin_promote_" + e;
    }
    function s(e) {
      return e.startsWith("community_admin_promote_");
    }
    function u(e) {
      return e.startsWith("chat_auto_muted_");
    }
    function c(e) {
      return "membership_approval_requests_banner_" + e;
    }
    function d(e) {
      return "newsletter_alerts_" + e;
    }
    function m(e) {
      return "subgroup_suggestions_banner_" + e;
    }
    function p(e) {
      return "ai_label_nux_" + e;
    }
    function _(e) {
      return "biz_broadcast_pro_chat_banner_" + e;
    }
    function f(e) {
      return "bb_cap_discovery_" + e;
    }
    var g = n("$InternalEnum")({
        EPHEMERAL: "ephemeral",
        EPHEMERAL_VIEW_ONCE: "ephemeral_view_once",
        EPHEMERAL_VIEW_ONCE_RECEIVER: "ephemeral_view_once_receiver",
        ARCHIVE: "archive",
        STATUS_QUICK_REPLIES: "status_quick_replies",
        COMMUNITY: "community",
        COMMUNITY_HOME: "community_home",
        KEEP_IN_CHAT: "keep_in_chat",
        FORWARD_MEDIA_WITH_CAPTION: "forward_media_with_caption",
        NEWSLETTER_MULTI_ADMIN: "newsletter_multi_admin",
        SUPPORT_AI: "support_ai",
        TOOLTIP_STATUS_ENTRY_POINT: "tooltip_status_entry_point",
        STATUS_PRIVATE_MENTIONS: "status_private_mentions",
        MESSAGE_LABEL_DEPRECATION_MIGRATED:
          "message_label_deprecation_migrated",
        ADD_TO_LISTS: "add_to_lists",
        WEB_UI_REFRESH: "web_ui_refresh",
        DO_AUTOMATIC_LABEL: "do_automatic_label",
        LAST_DATE_DIALOG_OPENED: "last_date_dialog_opened",
        META_AI_CTA_BANNER: "meta_ai_cta_banner",
        FEEDBACK_INTRO: "feedback_intro",
        NEWSLETTER_QUESTIONS_PRIVACY_BANNER:
          "newsletter_questions_privacy_banner",
        NEWSLETTER_QUESTIONS_RESPONSE_PRIVACY_BANNER:
          "newsletter_questions_response_privacy_banner",
        NOTIFICATION_GRANULARITY_AWARENESS_BANNER:
          "notification_granularity_awareness_banner",
        EPHEMERAL_AFTER_READ: "ephemeral_after_read",
        BUSINESS_AI_TOOLS_NUX: "business_ai_tools_nux",
        PRIVACY_SCREEN_UPSELL_BANNER: "privacy_screen_upsell_banner",
        WEB_CALLING_ACTIVATION_BANNER: "web_calling_activation_banner",
        TEE_CHAT_NOT_AVAILABLE_ON_WEB: "tee_chat_not_available_on_web",
        CUSTOMER_MANAGER_EDUCATION_BANNER: "customer_manager_education_banner",
        EMAIL_INVITE_NEW_BADGE: "email_invite_new_badge",
        SHARABLE_EVENTS_ONBOARDING_CHAT: "sharable_events_onboarding_chat",
        SHARABLE_EVENTS_ONBOARDING_GENERIC:
          "sharable_events_onboarding_generic",
        SHARABLE_SCHEDULED_CALL_ONBOARDING_CHAT:
          "sharable_scheduled_call_onboarding_chat",
        SHARABLE_SCHEDULED_CALL_ONBOARDING_GENERIC:
          "sharable_scheduled_call_onboarding_generic",
        WEB_SHARABLE_EVENTS_ACTIVATION_BANNER:
          "web_sharable_events_activation_banner",
        WEB_CONTACTS_AND_GROUPS_INTRO: "web_contacts_and_groups_intro",
      }),
      h = {
        COOL_OFF_NUX: {
          INCOMPLETE_BUSINESS_PROFILE_BANNER:
            "incomplete_business_profile_banner",
          PRODUCT_CATALOG_BANNER: "product_catalog_banner",
          COLLECTIONS: "collections_banner",
          CTWA_SUGGESTION: "ctwa_suggestion",
          ORDER_EXPANSION: "order_expansion",
          MESSAGE_LABEL_DEPRECATION_MIGRATED_CHAT_LIST:
            "message_label_deprecation_migrated_chat_list",
          WHATS_NEW: "whats_new",
          CUSTOMER_MANAGER_EDUCATION_BANNER:
            "customer_manager_education_banner",
        },
        VIEW_COUNT_NUX: {
          SAFARI_LIMITED_SUPPORT: "safari_limited_support",
          EPHEMERAL: "ephemeral",
          EPHEMERAL_VIEW_ONCE: "ephemeral_view_once",
          EPHEMERAL_VIEW_ONCE_RECEIVER: "ephemeral_view_once_receiver",
          COMMUNITY: "community",
          COMMUNITY_HOME: "community_home",
          EMAIL_INVITE_NEW_BADGE: "email_invite_new_badge",
          KEEP_IN_CHAT: "keep_in_chat",
          CHAT_ASSIGNMENT: "chat_assignment",
          TOOLTIP_AD_CREATION: "tooltip_ad_creation",
          CTWA_WAMO_UNKNOWN_AGE_HINT: "ctwa_wamo_unknown_age_hint",
          DESKTOP_UPSELL: "desktop_upsell",
          FORWARD_MEDIA_WITH_CAPTION: "forward_media_with_caption",
          ORDER_REQUEST_EDUCATION: "order_request_education",
          NEWSLETTER_MULTI_ADMIN: "newsletter_multi_admin",
          SUPPORT_AI: "support_ai",
          TOOLTIP_STATUS_ENTRY_POINT: "tooltip_status_entry_point",
          CAPI_GROUP_ABOUT_MODAL: "capi_group_about_modal",
          STATUS_PRIVATE_MENTIONS: "status_private_mentions",
          MESSAGE_LABEL_DEPRECATION_MIGRATED_PERMANENT:
            "message_label_deprecation_migrated_permanent",
          CAG_EVENTS_AWARENESS_BANNER: "cag_events_awareness_banner",
          ADD_TO_LISTS: "add_to_lists",
          SMB_LISTS_INTRO: "smb_lists_intro",
          WEB_UI_REFRESH: "web_ui_refresh",
          DO_AUTOMATIC_LABEL: "do_automatic_label",
          AE_ONBOARDING: "ae_onboarding",
          AE_ONBOARDING_LISTS_HOME: "ae_onboarding_lists_home",
          AE_ONBOARDING_NOT_NOW: "ae_onboarding_not_now",
          META_AI_CTA_BANNER: "meta_ai_cta_banner",
          NEWSLETTER_QUESTIONS_RESPONSE_PRIVACY_BANNER:
            "newsletter_questions_response_privacy_banner",
          NEWSLETTER_QUESTIONS_PRIVACY_BANNER:
            "newsletter_questions_privacy_banner",
          BUSINESS_BROADCAST_AUDIENCE_UPLOAD:
            "business_broadcast_audience_upload",
          WEB_CALLING_SHARED_NUX: "web_calling_shared_nux",
          WEB_CALLING_NAV_NUX: "web_calling_nav_nux",
          WEB_CALLING_EFFECTS_NUX: "web_calling_effects_nux",
          WEB_POWER_ADMIN_HUB_NAV_NUX: "web_power_admin_hub_nav_nux",
          NEWSLETTER_ADMIN_PROFILES_BANNER: "newsletter_admin_profiles_banner",
          NEWSLETTER_ADMIN_NOTIFICATION_SETTINGS_BANNER:
            "newsletter_admin_notification_settings_banner",
          BUSINESS_BROADCAST_CHAT_LIST_UPSELL:
            "business_broadcast_chat_list_upsell",
          BUSINESS_BROADCAST_HOME_UPSELL: "business_broadcast_home_upsell",
          BUSINESS_BROADCAST_GENAI_TOOLTIP: "business_broadcast_genai_tooltip",
          EPHEMERAL_AFTER_READ: "ephemeral_after_read",
          BUSINESS_AI_TOOLS_NUX: "business_ai_tools_nux",
          CUSTOMER_MANAGER_INTRO: "customer_manager_intro",
          CUSTOMER_MANAGER_SUGGESTED_UNREAD_CHATS:
            "customer_manager_suggested_unread_chats",
          CUSTOMER_MANAGER_SUGGESTED_PIPELINE_VIEW:
            "customer_manager_suggested_pipeline_view",
          CUSTOMER_MANAGER_SUGGESTED_LEAD_STAGES:
            "customer_manager_suggested_lead_stages",
          CONTACT_INFO_FIELDS_INTRO: "contact_info_fields_intro",
          NEWSLETTER_STATUS_INTRO: "newsletter_status_intro",
          NEWSLETTER_STATUS_ADD_TOOLTIP: "newsletter_status_add_tooltip",
          NCT_CAPPING_SUBSCRIPTION_TOAST: "nct_capping_subscription_toast",
          BUSINESS_AI_MESSAGE_EDITING_DISCOVERY_TOOLTIP:
            "business_ai_message_editing_discovery_tooltip",
          BUSINESS_ADVERTISE_ENTRY_POINT: "business_advertise_entry_point",
          CALL_SUMMARIES_TOOLS_ENTRY_POINT: "call_summaries_tools_entry_point",
          TEE_CHAT_NOT_AVAILABLE_ON_WEB: "tee_chat_not_available_on_web",
          STATUS_RESHARE_INTRO: "status_reshare_intro",
          CALL_SCREENING_INTRO: "call_screening_intro",
          SHARABLE_EVENTS_ONBOARDING_CHAT: "sharable_events_onboarding_chat",
          SHARABLE_EVENTS_ONBOARDING_GENERIC:
            "sharable_events_onboarding_generic",
          SHARABLE_SCHEDULED_CALL_ONBOARDING_CHAT:
            "sharable_scheduled_call_onboarding_chat",
          SHARABLE_SCHEDULED_CALL_ONBOARDING_GENERIC:
            "sharable_scheduled_call_onboarding_generic",
          NEW_CALL_LINK_AWARENESS_PROMO: "new_call_link_awareness_promo",
          WEB_SHARABLE_EVENTS_NAV_NUX: "web_sharable_events_nav_nux",
        },
      },
      y = {
        DEFAULT: "default_cool_off_banners_key",
        CATALOG: "catalog_banners_key",
        CTWA_SUGGESTION: "ctwa_suggestion_banners_key",
        ORDER_EXPANSION: "order_expansion_banner_key",
        MESSAGE_LABEL_DEPRECATION_MIGRATED_CHAT_LIST:
          "message_label_deprecation_migrated_chat_list_key",
        WHATS_NEW: "whats_new_cool_off_key",
        CUSTOMER_MANAGER_EDUCATION_BANNER:
          "customer_manager_education_banner_cool_off_key",
      };
    function C(e) {
      return e + "_cool_off";
    }
    ((i.NUX = e),
      (i.getCommunityAdminPromotionNuxKey = l),
      (i.isCommunityAdminPromotionNuxKey = s),
      (i.isChatAutoMutedNuxKey = u),
      (i.getMembershipApprovalRequestsBannerNuxKey = c),
      (i.getNewsletterAlertsBannerNuxKey = d),
      (i.getSubgroupSuggestionsBannerNuxKey = m),
      (i.getAILabelBannerNuxKey = p),
      (i.getBizBroadcastProChatBannerNuxKey = _),
      (i.getBBCapDiscoveryNuxSyncKey = f),
      (i.NuxSyncKey = g),
      (i.NuxKeyTypes = h),
      (i.CoolOffPeriodKeys = y),
      (i.asCoolOffNuxType = C));
  },
  66,
);
