__d(
  "CASDBLLoggingEntryPoint",
  [],
  function (t, n, r, o, a, i) {
    var e = Object.freeze({
      IG_PROMOTE_PAGE_NOT_CREATED: "ig_promote_page_not_created",
      IG_PROMOTE_PAGE_NOT_CONNECTED: "ig_promote_page_not_connected",
      IG_SETTINGS_BUSINESS_TAB: "ig_settings_business_tab",
      IG_SETTINGS_SEARCH_BAR: "ig_settings_search_bar",
      IG_EDIT_PROFILE: "ig_edit_profile",
      EDIT_PROFILE: "edit_profile",
      INSTAGRAM_SELF_PROFILE: "instagram_self_profile",
      IG_EDIT_PROFILE_LINK_CONFIRMATION: "ig_edit_profile_link_confirmation",
      IG_PERSONAL_TO_BUSINESS_CONVERSION: "ig_personal_to_business_conversion",
      IG_PERSONAL_TO_CREATOR_CONVERSION: "ig_personal_to_creator_conversion",
      IG_CLAIM_PAGE_UPSELL: "ig_claim_page_upsell",
      IG_CLAIM_LOCATION: "ig_claim_location",
      IG_CCP_TO_FB_ACCOUNT_SETUP: "ig_ccp_to_fb_account_setup",
      IG_CCP_LINK_TO_EXISTING_PAGE: "ig_ccp_link_to_existing_page",
      IG_CCP_LINK_TO_EXISTING_PAGE_CREATE_NEW_PAGE:
        "ig_ccp_link_to_existing_page_create_new_page",
      IG_CCP_TO_FB_CONSOLIDATED_FLOW: "ig_ccp_to_fb_consolidated_flow",
      IG_CCP_ACCOUNT_SETUP_INTEGRITY_SCREEN_REDIRECT:
        "ig_ccp_account_setup_integrity_screen_redirect",
      IG_CCP_ACTIVITY_FEED_NOTIF_IMPERSONATION:
        "ig_ccp_activity_feed_notif_impersonation",
      IG_CCP_MONETIZATION_ONBOARDING: "ig_ccp_monetization_onboarding",
      IG_FCM_UNLINKED_EXPANSION: "ig_fcm_unlinked_expansion",
      IG_AIRLIFT_LINKING: "ig_airlift_linking",
      IG_SHARE_TO_FB: "ig_share_to_fb",
      IG_CROSSPOST_POST: "ig_crosspost_post",
      IG_CROSSPOST_VIDEO: "ig_crosspost_video",
      IG_CROSSPOST_PANAVISION: "ig_crosspost_panavision",
      IG_FB_BADGE: "ig_fb_badge",
      IG_SETTINGS_SHARE_TO_FB: "ig_settings_share_to_fb",
      IG_BPL_PROACTIVE_MIGRATION: "ig_bpl_proactive_migration",
      IG_SERVICES: "ig_services",
      IG_APP_SHOPPING: "ig_app_shopping",
      UNKNOWN_IG_ENTRYPOINT_DO_NOT_USE: "unknown_ig_entrypoint_do_not_use",
      IG_XAR_TO_CCP_MIGRATION_V3_IN_M6_EXP:
        "ig_xar_to_ccp_migration_v3_in_m6_exp",
      IG_XAR_DEPRECATION_NEW_USERS: "ig_xar_deprecation_new_users",
      IG_PROFILE_COPY_FB_INGRESS: "ig_profile_copy_fb_ingress",
      IG_PROFILE_COPY_MEGAPHONE: "ig_profile_copy_megaphone",
      IG_WA_IG_EDIT_PROFILE: "ig_wa_ig_edit_profile",
      IG_WA_IG_PERSONAL_TO_BUSINESS_ONBOARDING:
        "ig_wa_ig_personal_to_business_onboarding",
      IG_BOOST_POST_UNIFIED: "ig_boost_post_unified",
      IG_WA_LINKING_QP: "ig_wa_linking_qp",
      IG_PHONE_NUMBER_CONTACT_OPTION_WA_UPSELL:
        "ig_phone_number_contact_option_wa_upsell",
      IG_SHARING_TO_OTHER_APPS_TAB: "ig_sharing_to_other_apps_tab",
      IG_WA_HACKY_ADS_ADD_URL_UPSELL: "ig_wa_hacky_ads_add_url_upsell",
      IG_WA_HACKY_ADS_SWITCH_AD_GOAL_UPSELL:
        "ig_wa_hacky_ads_switch_ad_goal_upsell",
      IG_STORIES_STICKER_TRAY: "ig_stories_sticker_tray",
      IG_WA_STORY_CROSSPOSTING: "ig_wa_story_crossposting",
      IG_WA_LINKING_IG_APP_UNKNOWN: "ig_wa_linking_ig_app_unknown",
      PAGE_SETTINGS: "page_settings",
      PAGE_SETTINGS_LINK_CONFIRMATION: "PAGE_SETTINGS_LINK_CONFIRMATION",
      PAGE_SETTINGS_LINK_OVERRIDE: "PAGE_SETTINGS_LINK_OVERRIDE",
      PAGE_SETTINGS_LINK_OVERRIDE_COMET: "PAGE_SETTINGS_LINK_OVERRIDE_COMET",
      PAGE_SETTINGS_INSTAGRAM_CONVERSION: "PAGE_SETTINGS_INSTAGRAM_CONVERSION",
      PAGE_SETTINGS_SYNC_INFO: "PAGE_SETTINGS_SYNC_INFO",
      PAGE_SETTINGS_COMET: "page_settings_comet",
      PAGE_SETTINGS_COMET_LINK_CONFIRMATION:
        "page_settings_comet_link_confirmation",
      PAYOUT_ONBOARDING_V2: "payout_onboarding_v2",
      PAGE_INFO: "page_info",
      PROFILE_PLUS_SETTINGS: "profile_plus_settings",
      PROFILE_PLUS_EDIT_LINKS_SETTING: "profile_plus_edit_links_setting",
      PROFILE_PLUS_SETTINGS_WITH_LINK_CONFIRMATION_V2:
        "profile_plus_settings_with_link_confirmation_v2",
      PROFILE_PLUS_SETTINGS_LINK_OVERRIDE:
        "profile_plus_settings_link_override",
      PAGE_SELF_VIEW: "page_self_view",
      UNIFIED_INBOX: "unified_inbox",
      UNIFIED_INBOX_ALL_MESSAGES: "unified_inbox_all_messages",
      UNIFIED_INBOX_IG_DIRECT: "unified_inbox_ig_direct",
      UNIFIED_INBOX_IG_DIRECT_V2: "unified_inbox_ig_direct_v2",
      UNIFIED_INBOX_IG_COMMENTS: "unified_inbox_ig_comments",
      UNIFIED_INBOX_IG_COMMENTS_V2: "unified_inbox_ig_comments_v2",
      UNIFIED_INBOX_BOTTOMSHEET: "unified_inbox_bottomsheet",
      UNIFIED_INBOX_NUX: "UNIFIED_INBOX_NUX",
      UNIFIED_INBOX_THREAD_LIST_UPSELL: "UNIFIED_INBOX_THREAD_LIST_UPSELL",
      UNIFIED_INBOX_FB_MESSENGER: "unified_inbox_fb_messenger",
      UNIFIED_INBOX_FB_COMMENTS: "unified_inbox_fb_comments",
      UNIFIED_INBOX_REAUTH: "unified_inbox_reauth",
      UNIFIED_INBOX_THREAD_LIST: "unified_inbox_thread_list",
      UNIFIED_INBOX_IG_ONLY_THREAD_LIST: "unified_inbox_ig_only_thread_list",
      BIZWEB_AD_CENTER: "bizweb_ad_center",
      BIZWEB_CONTENT_MANAGER: "BIZWEB_CONTENT_MANAGER",
      BIZWEB_CONTENT_MANAGER_IG_GRID_VIEW:
        "BIZWEB_CONTENT_MANAGER_IG_GRID_VIEW",
      BIZWEB_CONTENT_FEED_AND_GRID: "bizweb_content_feed_and_grid",
      BIZWEB_HOME_HEADER: "bizweb_home_header",
      BIZWEB_WELCOME_TOUR: "bizweb_welcome_tour",
      BIZWEB_WELCOME_TOUR_LINK_CONFIRMATION:
        "bizweb_welcome_tour_link_confirmation",
      BIZWEB_ALERT_CARD: "bizweb_alert_card",
      BIZWEB_ALERT_CARD_LINK_CONFIRMATION:
        "bizweb_alert_card_link_confirmation",
      BIZWEB_ALERT_CARD_FEATURE_CONFIRMATION:
        "bizweb_alert_card_feature_confirmation",
      BIZWEB_PROGRESSIVE_ONBOARDING: "bizweb_progressive_onboarding",
      BIZWEB_PROGRESSIVE_ONBOARDING_HOME_CARD:
        "bizweb_progressive_onboarding_home_card",
      BUSINESS_PROFILE_COMPLETION_METER: "business_profile_completion_meter",
      BIZWEB_COMPOSER: "bizweb_composer",
      BIZWEB_COMPOSER_IG_PLACEMENT_BANNER:
        "bizweb_composer_ig_placement_banner",
      BIZWEB_COPYRIGHT_MANUAL_CLAIM: "bizweb_copyright_manual_claim",
      BIZWEB_SIMPLIFIED_COMPOSER: "bizweb_simplified_composer",
      BIZWEB_POST_COMPLETION_UPSELL: "bizweb_post_completion_upsell",
      BIZWEB_SELF_VIEW_IG_TAB: "bizweb_self_view_ig_tab",
      BIZWEB_IG_LOGIN_REELS_COMPOSER: "bizweb_ig_login_reels_composer",
      BIZWEB_IG_LOGIN_ONBOARDING: "bizweb_ig_login_onboarding",
      BIZWEB_IG_LOGIN_STORIES_COMPOSER: "bizweb_ig_login_stories_composer",
      BIZWEB_POST_COMPOSER_LINK_PAGE_TO_IG_AFTERPARTY:
        "bizweb_post_composer_link_page_to_ig_afterparty",
      BIZWEB_HOME_ONBOARDING: "bizweb_home_onboarding",
      BIZWEB_HOME_GUIDANCE_CARD: "bizweb_home_guidance_card",
      BIZWEB_HOME_ADS_CARD_IG_CONNECT_UPSELL:
        "bizweb_home_ads_card_ig_connect_upsell",
      BIZWEB_INSIGHTS_PLAN_TAB: "bizweb_insights_plan_tab",
      BIZWEB_CREATOR_MARKETPLACE_PAID_PARTNERSHIP:
        "bizweb_creator_marketplace_paid_partnership",
      BIZWEB_IG_LOGIN_FTUX_REAUTH: "bizweb_ig_login_ftux_reauth",
      BIZWEB_STEPPER_ONBOARDING_REAUTH: "bizweb_stepper_onboarding_reauth",
      BIZWEB_PROFILE_MANAGEMENT_REAUTH: "bizweb_profile_management_reauth",
      BIZWEB_IG_LOGIN_POST_COMPOSER: "bizweb_ig_login_post_composer",
      BIZWEB_SETTINGS_ERROR_DISCLOSURE_MODAL:
        "bizweb_settings_error_disclosure_modal",
      BIZWEB_BUSINESS_ACCOUNT_SETUP: "bizweb_business_account_setup",
      BIZWEB_BUSINESS_ACCOUNT_SETUP_ALL_SUGGESTIONS:
        "bizweb_business_account_setup_all_suggestions",
      BIZWEB_BUSINESS_ACCOUNT_SETUP_SETTINGS_BANNER:
        "bizweb_business_account_setup_settings_banner",
      BIZWEB_BUSINESS_ACCOUNT_SETUP_BCM_ITEM:
        "bizweb_business_account_setup_bcm_item",
      BIZWEB_BUSINESS_ACCOUNT_SETUP_EMAIL:
        "bizweb_business_account_setup_email",
      BIZWEB_SETTINGS_LINKING_MANAGEMENT: "bizweb_settings_linking_management",
      BIZWEB_SETTINGS_LINKING_MANAGEMENT_FB_LOGIN_ON_INSTAGRAM_ASSET:
        "bizweb_settings_linking_management_fb_login_on_instagram_asset",
      BIZWEB_SETTINGS_LINKING_MANAGEMENT_FB_LOGIN_ON_PAGE_ASSET:
        "bizweb_settings_linking_management_fb_login_on_page_asset",
      BIZWEB_NON_BUSINESS_ACCOUNT_SETTINGS_CONNECTED_ASSETS:
        "bizweb_non_business_account_settings_connected_assets",
      BIZWEB_SETTINGS_REQUESTS: "bizweb_settings_requests",
      BIZWEB_SETTINGS_INFO: "bizweb_settings_info",
      BIZWEB_UAO_FREE_TRIAL_SIGN_UP: "bizweb_uao_free_trial_sign_up",
      BIZAPP_CONFIG_QUERY: "bizapp_config_query",
      BIZAPP_WELCOME_TOUR: "bizapp_welcome_tour",
      BIZAPP_SETTINGS: "bizapp_settings",
      BIZAPP_PAGE_COMPLETION_METER: "bizapp_page_completion_meter",
      BIZAPP_HOME_LINK_CONFIRMATION: "bizapp_home_link_confirmation",
      BIZAPP_SETTINGS_LINK_CONFIRMATION: "bizapp_settings_link_confirmation",
      BIZAPP_FTUX_ONBOARDING_TOOL_READINESS:
        "bizapp_ftux_onboarding_tool_readiness",
      BIZAPP_PROGRESSIVE_ONBOARDING: "bizapp_progressive_onboarding",
      BIZAPP_COMPOSER: "bizapp_composer",
      BIZAPP_REEL_COMPOSER: "bizapp_reel_composer",
      BIZAPP_STORY_COMPOSER: "bizapp_story_composer",
      BIZAPP_POST_AFTER_PARTY: "bizapp_post_after_party",
      BIZAPP_PUSH_NOTIFICATION_UPSELL: "bizapp_push_notification_upsell",
      BIZAPP_HOME_IG_NULL_STATE: "bizapp_home_ig_null_state",
      BIZAPP_HOME_FB_NULL_STATE: "bizapp_home_fb_null_state",
      IG_GENERAL: "ig_general",
      IG_LINK_CONFIRMATION: "ig_link_confirmation",
      ADS_MANAGER_CLICK_TO_MESSAGE: "ads_manager_click_to_message",
      ADS_MANAGER_UNIFIED_PROFILE_VISITS: "ads_manager_unified_profile_visits",
      ADS_MANAGER_REACH_AND_FREQUENCY_PAGE_IG_SECTION:
        "ads_manager_reach_and_frequency_page_ig_section",
      ADS_MANAGER_IDENTITY_SECTION: "ads_manager_identity_section",
      ADS_MANAGER_IDENTITY_SECTION_NO_PROFILES:
        "ads_manager_identity_section_no_profiles",
      ADS_MANAGER_IDENTITY_SECTION_ELIGIBILITY:
        "ads_manager_identity_section_eligibility",
      ADS_MANAGER_PARTNERSHIP_AD_IDENTITY_SECTION:
        "ads_manager_partnership_ad_identity_section",
      ADS_MANAGER_GUIDED_ONBOARDING: "ads_manager_guided_onboarding",
      ADS_MANAGER_CREATOR_DISCOVERY_PAGE: "ads_manager_creator_discovery_page",
      ADS_PUBLISH_VALIDATION: "ads_publish_validation",
      AMA_PAC_COMPOSER: "ama_pac_composer",
      AMA_INSTAGRAM_ACCOUNTS: "ama_instagram_accounts",
      AMA_STORIES_COMPOSER_EDITOR: "ama_stories_composer_editor",
      AMA_EDIT_POST: "ama_edit_post",
      AMA_AD_INSTAGRAM_ACCOUNT_EDITOR: "ama_ad_instagarm_account_editor",
      AMA_IMAGE_EDITOR: "ama_image_editor",
      AMA_IMAGE_EDITOR_BOTTOM_SHEET: "ama_image_editor_bottom_sheet",
      AMA_POST_ENGAGEMENT_INSTAGRAM_TAB: "ama_post_engagement_instagram_tab",
      AMA_CLICK_TO_MESSAGE: "ama_click_to_message",
      AMA_LOGO_PICKER: "ama_logo_picker",
      PAGE_IG_UPSELL_BOTTOM_SHEET: "page_ig_upsell_bottom_sheet",
      LAX_AD_CENTER_UNIFIED_TASK_LIST: "lax_ad_center_unified_task_list",
      LAX_AD_CENTER_UNIFIED_TASK_LIST_NT: "lax_ad_center_unified_task_list_nt",
      LAX_QUESTIONNAIRE: "lax_questionnaire",
      LAX_BOOST_POST_UNIFIED: "lax_boost_post_unified",
      LAX_BOOST_POST_UNIFIED_NT: "lax_boost_post_unified_nt",
      LAX_BOOST_POST_NON_UNIFIED: "lax_boost_post_non_unified",
      LAX_BOOST_POST_UNIFIED_EDIT: "lax_boost_post_unified_edit",
      LAX_BOOST_POST_NON_UNIFIED_EDIT: "lax_boost_post_non_unified_edit",
      LAX_BOOST_POST_SMART_PACKAGE: "lax_boost_post_smart_package",
      LAX_AD_CENTER_PRODUCT_PICKER_IG_UPSELL:
        "lax_ad_center_product_picker_ig_upsell",
      LAX_MBS_AD_CENTER_PRODUCT_PICKER_IG_UPSELL:
        "lax_mbs_ad_center_product_picker_ig_upsell",
      LAX_INSTANT_ADS_MESSAGING_DESTINATIONS:
        "lax_instant_ads_messaging_destinations",
      LAX_PROFILE_PLUS_LEFT_NAV_BOOST_IG_POST:
        "lax_profile_plus_left_nav_boost_ig_post",
      IG_SHOPPING_FBE: "ig_shopping_fbe",
      IG_SHOPPING_SHOPIFY_META_APP: "ig_shopping_shopify_meta_app",
      IG_SHOPPING_COMMERCE_MANAGER: "ig_shopping_commerce_manager",
      IG_SHOPPING_COMMERCE_MANAGER_ADD_TO_IG_CHANNEL:
        "ig_shopping_commerce_manager_add_to_ig_channel",
      IG_SHOPPING_COMMERCE_MANAGER_ADD_IG_ACCOUNT:
        "ig_shopping_commerce_manager_add_ig_account",
      IG_SHOPPING_COMMERCE_MANAGER_CHECKOUT:
        "ig_shopping_commerce_manager_checkout",
      IG_SHOPPING_GENERAL: "ig_shopping_general",
      SOCIAL_WIFI_SETTINGS: "social_wifi_settings",
      SOCIAL_WIFI_ONBOARDING: "social_wifi_onboarding",
      SOCIAL_WIFI_AYMT: "social_wifi_aymt",
      BUSINESS_CENTRAL_IDENTITY_CREATION: "BUSINESS_CENTRAL_IDENTITY_CREATION",
      FBE_INCONSISTENCY_FIX_FLOW: "fbe_inconsistency_fix_flow",
      FBE_IG_BUSINESS_ONBOARDING: "fbe_ig_business_onboarding",
      MEDIA_MANAGER_INBOX: "media_manager_inbox",
      AYMT_BIZAPP_GUIDANCE_CARD: "aymt_bizapp_guidance_card",
      AYMT_INCOMPLETE_TR_NOTIFICATION: "aymt_incomplete_tr_notification",
      AYMT_LINK_CONFIRMATION_MOBILE: "aymt_link_confirmation_mobile",
      AYMT_FLYTRAP_LINK_CONFIRMATION_MOBILE:
        "aymt_flytrap_link_confirmation_mobile",
      AYMT_COMET_PAGE_MEGAPHONE: "aymt_comet_page_megaphone",
      AYMT_PAGE_MEGAPHONE: "aymt_page_megaphone",
      LINK_IG_TO_FB_NOTIFICATION: "link_ig_to_fb_notification",
      AGENT_CONNECT_JOB_SUA_ACTION: "agent_connect_job_sua_action",
      CENTRA_SUA_ACTION: "centra_sua_action",
      IG_TEST_USER_TOOL: "ig_test_user_tool",
      INTEGRATION_TEST: "INTEGRATION_TEST",
      EXAMPLE: "example",
      BA_AUTO_CLAIMING_WITHOUT_LINKING: "ba_auto_claiming_without_linking",
      ALERT_CARD: "ALERT_CARD",
      WELCOME_TOUR: "WELCOME_TOUR",
      HOME: "HOME",
      HOME_BOTTOMSHEET: "home_bottomsheet",
      COMPOSER: "COMPOSER",
      FB_APPOINTMENTS_ONBOARDING_DEPRECATED:
        "fb_appointments_onboarding_deprecated",
      PAGE_INBOX_NUX_DEPRECATED: "page_inbox_nux_deprecated",
      PAGE_INBOX_IG_DIRECT_DEPRECATED: "page_inbox_ig_direct_deprecated",
      PAGE_INBOX_IG_COMMENTS_DEPRECATED: "page_inbox_ig_comments_deprecated",
      COMMERCE_MANAGER_IG_SANDBOX_ONBOARDING_FLOW_DEPRECATED:
        "commerce_manager_ig_sandbox_onboarding_flow_deprecated",
      CANVAS_DEPRECATED: "canvas_deprecated",
      BIZWEB_SETTINGS_PROFILE_SCOPE_DEPRECATED:
        "bizweb_settings_profile_scope_deprecated",
      ENT_PAGE_INSTAGRAM_BUSINESS_PRESENCE_EDGE_CONSISTENCY:
        "ent_page_instagram_business_presence_edge_consistency",
      IG_PAGE_BACKWARD_FIX_QP: "Ig_page_backward_fix_qp",
      IG_PAGE_BACKWARD_FIX_RULE_AND_FIXER:
        "ig_page_backward_fix_rule_and_fixer",
      IG_PAGE_BACKWARD_FIX_ASYNC_JOB: "ig_page_backward_fix_async_job",
      CLAIM_PAGE_AND_IG_TO_BUSINESS_DO_NOT_USE:
        "claim_page_and_ig_to_business_do_not_use",
      CONNECT_IG_TO_EXISTING_BUSINESS_DO_NOT_USE:
        "connect_ig_to_existing_business_do_not_use",
      UNKNOWN_LINK_DO_NOT_USE: "unknown_link_do_not_use",
      UNKNOWN_RECONFIRMATION_DO_NOT_USE: "unknown_reconfirmation_do_not_use",
      UNKNOWN_LINK_OVERRIDE_DO_NOT_USE: "unknown_link_override_do_not_use",
      UNKNOWN_UNLINK_DO_NOT_USE: "unknown_unlink_do_not_use",
      UNKNOWN_WHATSAPP_INBOX_DO_NOT_USE: "unknown_whatsapp_inbox_do_not_use",
      UNKNOWN_PAGE_WA_LINK_DO_NOT_USE: "unknown_page_wa_link_do_not_use",
      UNKNOWN_X_PAGE_LINK_INSTAGRAM_ACCOUNT_OAUTH_CONTROLLER_DO_NOT_USE:
        "unknown_x_page_link_instagram_account_oauth_controller_do_not_use",
      UNKNOWN_GRAPHQL_PRESMA_IG_OAUTH_CONNECT_MUTATION_DO_NOT_USE:
        "unknown_graphql_presma_ig_oauth_connect_mutation_do_not_use",
      UNKNOWN_GRAPHQL_PAGE_UNLINK_INSTAGRAM_ACCOUNT_MUTATION_DO_NOT_USE:
        "unknown_graphql_page_unlink_instagram_account_mutation_do_not_use",
      UNKNOWN_GRAPHQL_FBE_INSTAGRAM_SHOP_ENTITY_DO_NOT_USE:
        "unknown_graphql_fbe_instagram_shop_entity_do_not_use",
      UNKNOWN_GRAPHQL_CREATE_AND_CLAIM_INSTAGRAM_BUSINESS_PAGE_DO_NOT_USE:
        "unknown_graphql_create_and_claim_instagram_business_page_do_not_use",
      UNKNOWN_GRAPHQL_CHANGE_INSTAGRAM_BUSINESS_PAGE_DO_NOT_USE:
        "unknown_graphql_change_instagram_business_page_do_not_use",
      UNKNOWN_GRAPHQL_LWI_QUESTIONNAIRE_INSTAGRAM_LOGIN_URI_DO_NOT_USE:
        "unknown_graphql_lwi_questionnaire_instagram_login_uri_do_not_use",
      UNKNOWN_GRAPHQL_IG_PRESENCE_ACCOUNT_INFO_DO_NOT_USE:
        "unknown_graphql_ig_presence_account_info_do_not_use",
      UNKNOWN_GRAPHQL_PAGE_INSTAGRAM_LINKING_INTENT_DO_NOT_USE:
        "unknown_graphql_page_instagram_linking_intent_do_not_use",
      UNKNOWN_IG_GRAPHQL_SWITCH_TO_BUSINESS_ACCOUNT_DO_NOT_USE:
        "unknown_ig_graphql_switch_to_business_account_do_not_use",
      UNKNOWN_IG_GRAPHQL_MAKE_CONSISTENT_PAGE_CONNECTION_DO_NOT_USE:
        "unknown_ig_graphql_make_consistent_page_connection_do_not_use",
      UNKNOWN_GRAPHQL_CLAIM_INSTAGRAM_BUSINESS_UNOWNED_PAGE_DO_NOT_USE:
        "unknown_graphql_claim_instagram_business_unowned_page_do_not_use",
      UNKNOWN_GRAPHQL_PAGE_MAKE_IG_CONNECTION_CONSISTENT_DO_NOT_USE:
        "unknown_graphql_page_make_ig_connection_consistent_do_not_use",
      UNKNOWN_GRAPHQL_PAGE_CONNECT_INSTAGRAM_ACCOUNT_MUTATION_CALL_DO_NOT_USE:
        "unknown_graphql_page_connect_instagram_account_mutation_call_do_not_use",
      UNKNOWN_GRAPHQL_PRESMA_IG_CROSSPOST_PERMISSION_MUTATION_CALL_DO_NOT_USE:
        "unknown_graphql_presma_ig_crosspost_permission_mutation_call_do_not_use",
      UNKNOWN_GRAPHQL_CREATE_INSTAGRAM_BUSINESS_DO_NOT_USE:
        "unknown_graphql_create_instagram_business_do_not_use",
      UNKNOWN_GRAPHQL_FEATURE_CONFIRMATION_IG_MUTATION_DO_NOT_USE:
        "unknown_graphql_feature_confirmation_ig_mutation_do_not_use",
      PAGE_IG_UNLINK_ADS_ASSOC_INTERNAL_TOOL:
        "page_ig_unlink_ads_assoc_internal_tool",
      IG_PROFESSIONAL_TO_PERSONAL_CONVERSION:
        "ig_professional_to_personal_conversion",
      PAGE_COMPOSER: "page_composer",
      PAGE_AUTOMATED_ADS: "page_automated_ads",
      PAGE_CREATION: "page_creation",
      PAGE_ADD_CTA: "page_add_cta",
      FACEBOOK_STORY_STICKER: "facebook_story_sticker",
      BMX_CTWA_ADOPTION_PAGE_WA_LINKING_INTERNAL_TOOL:
        "bmx_ctwa_adoption_page_wa_linking_internal_tool",
      PAGE_WA_LINKING_PLACEHOLDER: "page_wa_linking_placeholder",
      CL_DEBUG_DOGFOODING_ACCOUNTS_TOOL: "cl_debug_dogfooding_accounts_tool",
      BIZWEB_META_AI_BIZ_AGENT_WA_ONBOARDING:
        "bizweb_meta_ai_biz_agent_wa_onboarding",
      BIZWEB_META_AI_BIZ_AGENT_IG_ONBOARDING:
        "bizweb_meta_ai_biz_agent_ig_onboarding",
      BIZWEB_META_AI_BIZ_AGENT_SETTINGS: "bizweb_meta_ai_biz_agent_settings",
      WEAVE_SETTINGS: "weave_settings",
      MAIBA_LINK_WHATSAPP_NUMBER_TOOL: "maiba_link_whatsapp_number_tool",
      GENAI_BUSINESS_SETUP_LINK_PAGE_IG: "genai_business_setup_link_page_ig",
      CMDF_INTERNAL_TOOL: "cmdf_internal_tool",
      META_CREATOR_ACCELERATOR: "meta_creator_accelerator",
      FB_CREATOR_ACCELERATOR: "fb_creator_accelerator",
      PRODASH_NEXT_STEPS: "prodash_next_steps",
      PAGE_SETUP_CHECKLIST: "page_setup_checklist",
      BUSINESS_MESSAGING_UNIFIED_ONBOARDING:
        "business_messaging_unified_onboarding",
      FCM_ONBOARDING_IG_LINKING: "fcm_onboarding_ig_linking",
      WHATSAPP_SMB_APP_BUSINESS_HOME: "whatsapp_smb_app_business_home",
      WHATSAPP_SMB_APP_BUSINESS_PROFILE: "whatsapp_smb_app_business_profile",
      WHATSAPP_SMB_APP_DEEPLINK: "whatsapp_smb_app_deeplink",
      WHATSAPP_SMB_APP_USERNAME: "whatsapp_smb_app_username",
      WAM_CTWA_OVERVIEW_MODULE: "wam_ctwa_overview_module",
      WHATSAPP_ADS_IDENTITY_RELINK: "whatsapp_ads_identity_relink",
      FBE_COMMERCE_FLOW: "fbe_commerce_flow",
      BIZWEB_EMPTY_BP_CLAIM_PAGES: "bizweb_empty_bp_claim_pages",
      BIZWEB_JEWEL_NOTIFICATIONS: "bizweb_jewel_notifications",
      BIZWEB_SETTINGS: "bizweb_settings",
      BIZWEB_SETTINGS_CLAIM_PAGE_MODAL: "bizweb_settings_claim_page_modal",
      BIZWEB_SETTINGS_CLAIM_DEVELOPER_BILLABLE_ACCOUNT:
        "bizweb_settings_claim_developer_billable_account",
      BIZWEB_SETTINGS_PARTNERS: "bizweb_settings_partners",
      BIZWEB_SETTINGS_SETUP_GUIDE_TAB: "bizweb_settings_setup_guide_tab",
      BIZWEB_BUSINESS_ACCOUNT_SETUP_CLAIM:
        "bizweb_business_account_setup_claim",
      BIZWEB_BUSINESS_MESSAGING_LANDING_PAGE:
        "bizweb_business_messaging_landing_page",
      BIZWEB_INVENTORY_ONBOARDING: "bizweb_inventory_onboarding",
      BIZWEB_INBOX_EMAIL_ONBOARDING: "bizweb_inbox_email_onboarding",
      BIZWEB_INBOX_WA_ONBOARDING: "bizweb_inbox_wa_onboarding",
      BIZWEB_BIZ_ACCOUNT_SETUP_AND_REVIEW:
        "bizweb_biz_account_setup_and_review",
      BIZWEB_BIZ_SETUP_REVIEW_CARD: "bizweb_biz_setup_review_card",
      BIZWEB_WHATSAPP_COEX_ONBOARDING_UNIFIED_INBOX:
        "bizweb_whatsapp_coex_onboarding_unified_inbox",
      BIZWEB_WHATSAPP_ONBOARDING_UNIFIED_INBOX:
        "bizweb_whatsapp_onboarding_unified_inbox",
      BIZ_HOME_AD_ACCOUNT: "biz_home_ad_account",
      BIZ_HOME_PAGE: "biz_home_page",
      BIZ_INBOX_SETTINGS_MESSAGING_AI: "biz_inbox_settings_messaging_ai",
      BUSINESS_MANAGER_SETTINGS: "business_manager_settings",
      BUSINESS_MANAGER_SETTINGS_PAGES: "business_manager_settings_pages",
      BUSINESS_MANAGER_SETTINGS_INSTAGRAM_ACCOUNTS:
        "business_manager_settings_instagram_accounts",
      BUSINESS_MANAGER_SETTINGS_AD_ACCOUNTS:
        "business_manager_settings_ad_accounts",
      BUSINESS_MANAGER_SETTINGS_CATALOGS: "business_manager_settings_catalogs",
      CATALOG_MANAGER: "catalog_manager",
      COMMERCE_MANAGER_OFFSITE: "commerce_manager_offsite",
      COMMERCE_MANAGER_ONBOARDING_IG_LINK:
        "commerce_manager_onboarding_ig_link",
      COMMERCE_MANAGER_ONBOARDING_FB_LINK:
        "commerce_manager_onboarding_fb_link",
      ADS_MANAGER_CLICK_TO_MESSAGE_FOR_CLAIMING:
        "ads_manager_click_to_message_for_claiming",
      ADS_MANAGER_UNIFIED_PROFILE_VISITS_FOR_CLAIMING:
        "ads_manager_unifed_profile_visits_for_claiming",
      ADS_MANAGER_GUIDED_ONBOARDING_BUSINESS_ASSET_CLAIM:
        "ads_manager_guided_onboarding_business_asset_claim",
      IG_SHOPPING_ONBOARDING: "ig_shopping_onboarding",
      FB_SHOPPING_ONBOARDING: "fb_shopping_onboarding",
      CM_SHOPPING_ONBOARDING: "cm_shopping_onboarding",
      WHATSAPP_BUSINESS_ONBOARDING_EMBEDDED_SIGNUP_BUSINESS_ACCOUNT:
        "whatsapp_business_onboarding_embedded_signup_business_account",
      WHATSAPP_BUSINESS_LOGIN_ONBOARDING_EMBEDDED_SIGNUP_BUSINESS_ACCOUNT:
        "whatsapp_business_login_onboarding_embedded_signup_business_account",
      PAGE_WHATSAPP_LINKING: "page_whatsapp_linking",
      IG_WHATSAPP_LINKING: "ig_whatsapp_linking",
      M_ASSET_ONBOARDING_ADD_PERSONAL_ASSET:
        "m_asset_Onboarding_add_personal_asset",
      ASSET_ONBOARDING_MANAGE_BUSINESS_ASSET:
        "asset_Onboarding_manage_business_asset",
      BUSINESS_ACCOUNT_TEST_PAGE_CREATION_ASYNC_JOB:
        "business_account_test_page_creation_async_job",
      INTERN_BUSINESS_QUICK_START_CREATE_CONTROLLER:
        "intern_business_quick_start_create_controller",
      FBL4B_SUAT_ONBOARDING: "fbl4b_suat_onboarding",
      MV4B_MOBILE_ONBOARDING: "MV4B_MOBILE_ONBOARDING",
      BP_BAA_ONBOARDING: "BP_BAA_ONBOARDING",
      GENAI_BUSINESS_SETUP: "genai_business_setup",
      MAIBA_WORKSPACE: "maiba_workspace",
      GMV_MAX_SELLER_PAGE_PROVISIONING: "gmv_max_seller_page_provisioning",
      BUSINESS_ACCOUNT_CREATION_DO_NOT_USE:
        "business_account_creation_do_not_use",
      IG_SWITCH_TO_BUSINESS_ACCOUNT_ASYNC_JOB:
        "ig_switch_to_business_account_async_job",
      IG_SWITCH_TO_BUSINESS_ACCOUNT_ASYNC_JOB_CREATE_BM_TRANSFORMER:
        "ig_switch_to_business_account_async_job_create_bm_transformer",
      IG_SWITCH_TO_BUSINESS_ACCOUNT_SYNC: "ig_switch_to_business_account_sync",
      IG_SWITCH_TO_BUSINESS_ACCOUNT_SYNC_CREATE_BM_TRANSFORMER:
        "ig_switch_to_business_account_sync_create_bm_transformer",
      REMOVE_IG_FROM_BUSINESS: "remove_ig_from_business",
      FBE_PREPARE_ASSETS_FOR_INSTALL: "fbe_prepare_assets_for_install",
      IG_CLAIM_IG_INTO_PAGE_BUSINESS: "ig_claim_ig_into_page_business",
      WIZ_BUSINESS_ASSET: "wiz_business_asset",
      IG_CLAIM_IG_INTO_WA_BUSINESS: "ig_claim_ig_into_wa_business",
      BIZWEB_SETTINGS_IGPCP: "bizweb_settings_igpcp",
      BIZWEB_SETTINGS_REAUTH: "bizweb_settings_reauth",
      BIZWEB_SETTINGS_ADD_CONTACT_INFO_UPDATE_BUSINESS_USER_FOR_IGMA:
        "bizweb_settings_add_contact_info_update_business_user_for_igma",
      BIZWEB_SETTINGS_EDIT_CONFIRMED_USER_INFO_UPDATE_BUSINESS_USER_FOR_IGMA:
        "bizweb_settings_edit_confirmed_user_info_update_business_user_for_igma",
      BIZWEB_SETTINGS_REVIEW_BUSINESS_ASSETS_UPDATE_BUSINESS_USER_TOS:
        "bizweb_settings_review_business_assets_update_business_user_tos",
      BIZWEB_SETTINGS_REAUTH_CONFIRM_POPOVER_UPDATE_BUSINESS_USER_TOS:
        "bizweb_settings_reauth_confirm_popover_update_business_user_tos",
      BIZWEB_SETTINGS_CLAIM_IG_ACCOUNT_UPDATE_BUSINESS_USER_FOR_IGMA:
        "bizweb_settings_claim_ig_account_update_business_user_for_igma",
      BIZWEB_SETTINGS_CLAIM_CUSTOM_CONVERSION_FOR_BUSINESS:
        "bizweb_settings_settings_claim_custom_conversion_for_business",
      BUSINESS_MANAGER_BUSINESS_INFO: "business_manager_business_info",
      WHATSAPP_BUSINESS_ACCOUNT_CREATE_STEP:
        "whatsapp_business_account_create_step",
      WHATSAPP_ONBOARDING_DEV_BUSINESS_ACCOUNT:
        "whatsapp_onboarding_dev_business_account",
      GEN_BUILDER_FOR_CREATE_MISS_BUSINESS_ID_NOT_CLAIMING:
        "gen_builder_for_create_miss_business_id_not_claiming",
      WHATSAPP_ONBOARDING_EMBEDDED_SIGNUP_FLOW:
        "whatsapp_onboarding_embedded_signup_flow",
      AD_NETWORK_BUSINESS_PAYOUTS: "ad_network_business_payouts",
      BUSINESS_SETTINGS_CLAIM_APPLICATION:
        "business_settings_claim_application",
      X_BUSINESS_CREATION_FOR_ENTERPRISE_ASYNC_CONTROLLER:
        "x_business_creation_for_enterprise_async_controller",
      X_DEVELOPER_BUSINESS_CREATE_ACCOUNT_CONTROLLER:
        "x_developer_business_create_account_controller",
      WHITEHAT_FBDL_BUSINESS_HELPER: "whitehat_fbdl_business_helper",
      ENT_WHATSAPP_ADS_IDENTITY_LINKING_CRITICAL_OBSERVER:
        "ent_whatsapp_ads_identity_linking_critical_observer",
      MMA_MODEL_API_MI: "mma_model_api_mi",
      CLAIM_HIDDEN_PAGE_TRIGGER: "claim_hidden_page_trigger",
      INSTAGRAM_TO_BUSINESS_TRIGGER_DO_NOT_USE:
        "instagram_to_business_trigger_do_not_use",
      PRIMARY_PAGE_IS_A_PAGE_TOO_TRIGGER_DO_NOT_USE:
        "primary_page_is_a_page_too_trigger_do_not_use",
      TRANSFER_PAGE_OWNERSHIP_TO_REQUESTING_BUSINESS_TRIGGER_DO_NOT_USE:
        "transfer_page_ownership_to_requesting_biz_trigger_do_not_use",
      FBE_ADD_PROFILE_TRIGGER_DO_NOT_USE: "fbe_add_profile_trigger_do_not_use",
      ADD_PAGE_TO_BUSINESS_TRIGGER_DO_NOT_USE:
        "add_page_to_business_trigger_do_not_use",
      ENT_IG_ADS_IDENTITY_ASSIGN_BUSINESS_ON_CREATEION_TRIGGER_DO_NOT_USE:
        "ent_ig_ads_identity_assign_business_on_creative_trigger_do_not_use",
      ENT_IG_ADS_IDENTITY_ASSIGN_BUSINESS_ON_UPDATE_TRIGGER_DO_NOT_USE:
        "ent_ig_ads_identity_assign_business_on_update_trigger_do_not_use",
      X_BUSINESS_ACCOUNT_CREATION_ASYNC_CONTROLLER_DO_NOT_USE:
        "x_business_account_creation_async_controller_do_not_use",
      WHITEHAT_FBDL_ADD_BIZ_PAGES_ACTION_DO_NOT_USE:
        "whitehat_facebookdl_add_biz_pages_action_do_not_use",
      ADD_PAGE_CREATOR_AS_PAGE_ADMIN_CRTICAL_OBSERVER:
        "add_page_creator_as_page_admin_crtical_observer",
      BUSINESS_USER_MOVE_IG_AD_ACCOUNT_OBSERVER:
        "business_user_move_ig_ad_account_observer",
      MOVE_IABP_OBSERVER: "move_iabp_observer",
      WHATSAPP_AD_ACCOUNT_CREATION: "whatsapp_ad_account_creation",
      BUSINESS_MANAGER_AD_ACCOUNT_CREATION:
        "business_manager_ad_account_creation",
      INSTAGRAM_AD_ACCOUNT_CREATION: "instagram_ad_account_creation",
      BUSINESS_AD_ACCOUNT_MOVER: "business_ad_account_mover",
      UNIFIED_SELECTOR_CREATION_BUTTON: "unified_selector_creation_button",
      PERSONAL_SCOPE_AUTO_PROMPT: "personal_scope_auto_prompt",
      CLAIM_FLOATING_ASSET_BUTTON: "claim_floating_asset_button",
      PRODUCT_UPDATE_CARD: "product_update_card",
      MBS_BUSINESS_CREATION_IN_SCOPE_SELECTOR_FOOTER:
        "mbs_business_creation_in_scope_selector_footer",
      HOME_CARD_CREATION_BUTTON: "home_card_creation_button",
      PROMINENT_HOME_CARD_CREATION_BUTTON:
        "prominent_home_card_creation_button",
      PROGRESSIVE_ONBOARDING_CREATE_BUTTON:
        "progressive_onboarding_create_button",
      MV4B_LOCAL_SETTING_PERM_ENTRYPOINT: "mv4b_local_setting_perm_entrypoint",
      MV4B_MBS_HOME_CARD_UPSELL: "mv4b_mbs_home_card_upsell",
      AM_SYD_NUO_WIDGET: "am_syd_nuo_widget",
      MBS_NO_AVAILABLE_BUSINESS_SCOPE_NULL_STATE:
        "mbs_no_available_business_scope_null_state",
      AM_OAS_BPBAA_CAPI_UPSELL_PCR: "am_oas_bpbaa_capi_upsell_pcr",
      AM_OAS_BPBAA_CAPI_UPSELL_PCR_ASP: "am_oas_bpbaa_capi_upsell_pcr_asp",
      AM_OAS_BPBAA_CAPI_UPSELL_MFR: "am_oas_bpbaa_capi_upsell_mfr",
      AM_BPBAA_CAPI_UPSELL_CAMPAIGN_MANAGER_L1:
        "am_bpbaa_capi_upsell_campaign_manager_l1",
      AM_BPBAA_CAPI_UPSELL_EVENT_MANAGER_CONNECT_DATA:
        "am_bpbaa_capi_upsell_event_manager_connect_data",
      AM_BPBAA_CAPI_UPSELL_CAMPAIGN_MANAGER_L1_PIXEL:
        "am_bpbaa_capi_upsell_campaign_manager_l1_pixel",
      AM_BPBAA_CAPI_UPSELL_CAMPAIGN_MANAGER_L1_OFFLINE:
        "am_bpbaa_capi_upsell_campaign_manager_l1_offline",
      EM_MADA_PARTNER_INTEGRATION_CONNECT_ACCOUNT:
        "em_mada_partner_integration_connect_account",
      LWI_AUTOCAT_CATALOG_GUIDANCE_CARD: "lwi_autocat_catalog_guidance_card",
      LWI_MDA_PIXEL_SETUP_CONNECT: "lwi_mda_pixel_setup_connect",
      TEST: "test",
      SHOPIFY_APP_TEST: "shopify_app_test",
      SHOP_TEST: "shop_test",
      UI_EXAMPLE: "ui_example",
      UNKNOWN: "unknown",
      OBSERVER: "observer",
      LISTENER: "listener",
      CONSISTENCY_RULE: "consistency_rule",
      BACKFILL: "backfill",
      TRIGGER_DO_NOT_USE: "trigger_do_not_use",
      BPL_LINK_DO_NOT_USE: "bpl_link_do_not_use",
      SCRIPT: "script",
      SHOP_AD_OPPORTUNITY_INTERNAL_TOOL: "shop_ad_opportunity_internal_tool",
      IG_SALES_OBJECTIVE_A2: "ig_sales_objective_a2",
      IG_BOOST_PRO2PRO: "ig_boost_pro2pro",
      GEN_FIX_INSTAGRAM_BUSINESS_ASSET_BUSINESS_CONNECTION_DO_NOT_USE:
        "gen_fix_instagram_business_asset_business_connection_do_not_use",
      GEN_CONNECT_INSTAGRAM_ASSET_TO_BUSINESS_DO_NOT_USE:
        "gen_connect_instagram_asset_to_business_do_not_use",
      COMMERCE_OFFSITE_ONBOARDING_ADD_IG_TO_BUSINESS_OPERATION_DO_NOT_USE:
        "commerce_offsite_onboarding_add_ig_to_business_operation_do_not_use",
      COMMERCE_OFFSITE_ONBOARDING_ADD_PAGE_TO_BUSINESS_OPERATION_DO_NOT_USE:
        "commerce_offsite_onboarding_add_page_to_business_operation_do_not_use",
      COMMERCE_ONBOARDING_ADD_IG_TO_CATALOG_BUSINESS_OPERATION_DO_NOT_USE:
        "commerce_onboarding_add_ig_to_catalog_business_operation_do_not_use",
      NUCLEAR_ROLLBACK_SWAP_BUSINESS_DO_NOT_USE:
        "nuclear_rollback_swap_business_do_not_use",
      NUCLEAR_ROLLBACK_REMOVE_FROM_BUSINESS_DO_NOT_USE:
        "nuclear_rollback_remove_from_business_do_not_use",
      UNCLEAR_ROLLBACK_PAGE_REMOVE_FROM_BUSINESS_DO_NOT_USE:
        "unclear_rollback_page_remove_from_business_do_not_use",
      ACCEPT_BUSINESS_OWNERSHIP_DO_NOT_USE:
        "accept_business_ownership_do_not_use",
      ADD_OWN_PAGE_TO_BUSINESS_DO_NOT_USE:
        "add_own_page_to_business_do_not_use",
      ADD_PAGE_INTO_MWA_OWNED_BUSINESS_DO_NOT_USE:
        "add_page_into_mwa_owned_business_do_not_use",
      ADD_PAGE_TO_BUSINESS_DO_NOT_USE: "add_page_to_business_do_not_use",
      FBE_MAYBE_CREATE_CMS_DO_NOT_USE: "fbe_maybe_create_cms_do_not_use",
      BUSINESS_ROLLBACK_TOOL_DO_NOT_USE: "business_rollback_tool_do_not_use",
      GEN_CREATE_OR_UPDATE_BUSINESS_WITH_FB_VC_DO_NOT_USE:
        "gen_create_or_update_business_with_fb_vc_do_not_use",
      ADDITIONAL_PROFILE_PLUS_CREATION_DO_NOT_USE:
        "additional_profile_plus_creation_do_not_use",
      ADDITIONAL_PROFILE_PLUS_LOCATION_CHILD_PAGE_CREATION:
        "additional_profile_plus_location_child_page_creation",
      PAGE_CREATION_DO_NOT_USE: "page_creation_do_not_use",
      GEN_UPDATE_OWNER_BUSINESS_FOR_AP_DO_NOT_USE:
        "gen_update_owner_business_for_ap_do_not_use",
      GEN_LINK_PAGE_TO_MBA_DO_NOT_USE: "gen_link_page_to_mba_do_not_use",
      UPDATE_META_BUSINESS_ACCOUNT_GRAPHQL_DO_NOT_USE:
        "update_meta_business_account_graphql_do_not_use",
      GEN_CREATE_PROFILE_PLUS_PAGE_DO_NOT_USE:
        "gen_create_profile_plus_page_do_not_use",
      GEN_AI_CHARACTER_CREATION_SCRIPT_DO_NOT_USE:
        "gen_ai_character_creation_script_do_not_use",
      X_AD_CREATE_PAGE_CONTROLLER_DO_NOT_USE:
        "x_ad_create_page_controller_do_not_use",
      X_AYMC_BULK_ASSETS_IMPORT_CONTROLLER_DO_NOT_USE:
        "x_aymc_bulk_assets_import_controller_do_not_use",
      X_BUSINESS_ADD_BUSINESS_OBJECT_CONNECTIONS_ASYNC_CONTROLLER_DO_NOT_USE:
        "x_business_add_business_object_connections_async_controller_do_not_use",
      ONE_CATALOG_CLONE_SETUP_SCRIPT_CONTROLLER_DO_NOT_USE:
        "one_catalog_clone_setup_script_controller_do_not_use",
      CLAIM_PEER_MARKET_PAGES_ASYNC_JOB_DO_NOT_USE:
        "claim_peer_market_pages_async_job_do_not_use",
      IMPORT_PEER_LOCATION_PAGES_ASYNC_JOB_DO_NOT_USE:
        "import_peer_location_pages_async_job_do_not_use",
      IMPORT_CHILD_LOCATION_PAGES_ASYNC_JOB_DO_NOT_USE:
        "import_child_location_pages_async_job_do_not_use",
      GEN_CREATE_BUSINESS_ACCOUNT_DO_NOT_USE:
        "gen_create_business_account_do_not_use",
      T_LIGHT_WEIGHT_BUSINESS_CREATION_ASYNC_CONTROLLER_DO_NOT_USE:
        "t_light_weight_business_creation_async_controller_do_not_use",
      AI_STUDIO: "ai_studio",
      GRAPH_BUSINESS_OWNED_PAGES_POST_DO_NOT_USE:
        "graph_business_owned_pages_post_do_not_use",
      GRAPH_BUSINESS_OWNED_PAGES_POST_THIRD_PARTY_DO_NOT_USE:
        "graph_business_owned_pages_post_third_party_do_not_use",
      GRAPH_USER_BIZ_POST_DO_NOT_USE: "graph_user_biz_post_do_not_use",
      GRAPH_BUSINESS_MANAGED_PARTNER_BUSINESSES_POST_DO_NOT_USE:
        "graph_business_managed_partner_businesses_post_do_not_use",
      GRAPH_BUSINESS_POST_DO_NOT_USE: "graph_business_post_do_not_use",
      GRAPH_BUSINESS_POST_THIRD_PARTY_DO_NOT_USE:
        "graph_business_post_third_party_do_not_use",
      AM_EVENTS_MANAGER_CONNECT_DATA: "am_events_manager_connect_data",
      AM_EVENTS_MANAGER_CAMPAIGN_TRACKING:
        "am_events_manager_campaign_tracking",
      INTERNAL_IG_PRO_IGBU_TOOL: "internal_ig_pro_igbu_tool",
      IG_PROFESSIONAL_SETTINGS: "ig_professional_settings",
      AP_PLUS_SETTINGS: "ap_plus_settings",
      WA_SMB_SETTINGS: "whatsapp_smb_settings",
      DEEPLINK_FROM_IG: "deeplink_from_ig",
      DEEPLINK_FROM_FB: "deeplink_from_fb",
      FB_ADDITIONAL_PROFILE_PLUS_QP: "fb_additional_profile_plus_qp",
      BUSINESS_MANAGER_SETTINGS_BULK_REQUEST:
        "business_manager_settings_bulk_request",
      BUSINESS_MANAGER_SETTINGS_REQUESTS: "business_manager_settings_requests",
      MBS_WEB_IG_REAUTH: "mbs_web_ig_reauth",
    });
    i.default = e;
  },
  66,
);
