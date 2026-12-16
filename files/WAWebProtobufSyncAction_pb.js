__d(
  "WAWebProtobufSyncAction.pb",
  [
    "$InternalEnum",
    "WAProtoConst",
    "WAWebProtobufsChatLockSettings.pb",
    "WAWebProtobufsDeviceCapabilities.pb",
    "WAWebProtobufsProtocol.pb",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = (s = n("$InternalEnum"))({
        COLLECTION_NAME_UNKNOWN: 0,
        REGULAR: 1,
        REGULAR_LOW: 2,
        REGULAR_HIGH: 3,
        CRITICAL_BLOCK: 4,
        CRITICAL_UNBLOCK_LOW: 5,
      }),
      c = s({
        STAR_ACTION: 2,
        CONTACT_ACTION: 3,
        MUTE_ACTION: 4,
        PIN_ACTION: 5,
        SECURITY_NOTIFICATION_SETTING: 6,
        PUSH_NAME_SETTING: 7,
        QUICK_REPLY_ACTION: 8,
        RECENT_EMOJI_WEIGHTS_ACTION: 11,
        LABEL_MESSAGE_ACTION: 13,
        LABEL_EDIT_ACTION: 14,
        LABEL_ASSOCIATION_ACTION: 15,
        LOCALE_SETTING: 16,
        ARCHIVE_CHAT_ACTION: 17,
        DELETE_MESSAGE_FOR_ME_ACTION: 18,
        KEY_EXPIRATION: 19,
        MARK_CHAT_AS_READ_ACTION: 20,
        CLEAR_CHAT_ACTION: 21,
        DELETE_CHAT_ACTION: 22,
        UNARCHIVE_CHATS_SETTING: 23,
        PRIMARY_FEATURE: 24,
        ANDROID_UNSUPPORTED_ACTIONS: 26,
        AGENT_ACTION: 27,
        SUBSCRIPTION_ACTION: 28,
        USER_STATUS_MUTE_ACTION: 29,
        TIME_FORMAT_ACTION: 30,
        NUX_ACTION: 31,
        PRIMARY_VERSION_ACTION: 32,
        STICKER_ACTION: 33,
        REMOVE_RECENT_STICKER_ACTION: 34,
        CHAT_ASSIGNMENT: 35,
        CHAT_ASSIGNMENT_OPENED_STATUS: 36,
        PN_FOR_LID_CHAT_ACTION: 37,
        MARKETING_MESSAGE_ACTION: 38,
        MARKETING_MESSAGE_BROADCAST_ACTION: 39,
        EXTERNAL_WEB_BETA_ACTION: 40,
        PRIVACY_SETTING_RELAY_ALL_CALLS: 41,
        CALL_LOG_ACTION: 42,
        UGC_BOT: 43,
        STATUS_PRIVACY: 44,
        BOT_WELCOME_REQUEST_ACTION: 45,
        DELETE_INDIVIDUAL_CALL_LOG: 46,
        LABEL_REORDERING_ACTION: 47,
        PAYMENT_INFO_ACTION: 48,
        CUSTOM_PAYMENT_METHODS_ACTION: 49,
        LOCK_CHAT_ACTION: 50,
        CHAT_LOCK_SETTINGS: 51,
        WAMO_USER_IDENTIFIER_ACTION: 52,
        PRIVACY_SETTING_DISABLE_LINK_PREVIEWS_ACTION: 53,
        DEVICE_CAPABILITIES: 54,
        NOTE_EDIT_ACTION: 55,
        FAVORITES_ACTION: 56,
        MERCHANT_PAYMENT_PARTNER_ACTION: 57,
        WAFFLE_ACCOUNT_LINK_STATE_ACTION: 58,
        USERNAME_CHAT_START_MODE: 59,
        NOTIFICATION_ACTIVITY_SETTING_ACTION: 60,
        LID_CONTACT_ACTION: 61,
        CTWA_PER_CUSTOMER_DATA_SHARING_ACTION: 62,
        PAYMENT_TOS_ACTION: 63,
        PRIVACY_SETTING_CHANNELS_PERSONALISED_RECOMMENDATION_ACTION: 64,
        BUSINESS_BROADCAST_ASSOCIATION_ACTION: 65,
        DETECTED_OUTCOMES_STATUS_ACTION: 66,
        MAIBA_AI_FEATURES_CONTROL_ACTION: 68,
        BUSINESS_BROADCAST_LIST_ACTION: 69,
        MUSIC_USER_ID_ACTION: 70,
        STATUS_POST_OPT_IN_NOTIFICATION_PREFERENCES_ACTION: 71,
        AVATAR_UPDATED_ACTION: 72,
        GALAXY_FLOW_ACTION: 73,
        PRIVATE_PROCESSING_SETTING_ACTION: 74,
        NEWSLETTER_SAVED_INTERESTS_ACTION: 75,
        AI_THREAD_RENAME_ACTION: 76,
        INTERACTIVE_MESSAGE_ACTION: 77,
        SETTINGS_SYNC_ACTION: 78,
        OUT_CONTACT_ACTION: 79,
        NCT_SALT_SYNC_ACTION: 80,
        BUSINESS_BROADCAST_CAMPAIGN_ACTION: 81,
        BUSINESS_BROADCAST_INSIGHTS_ACTION: 82,
        CUSTOMER_DATA_ACTION: 83,
        SUBSCRIPTIONS_SYNC_V2_ACTION: 84,
        THREAD_PIN_ACTION: 85,
        AUTO_ORGANIZE_BUSINESS_CHAT_SETTING: 86,
        BIZ_AI_SETTINGS_NUDGE_ACTION: 87,
        COEX_V2_VERSION_ACTION: 88,
        WASA_ROOT_SECRET_ACTION: 89,
        BUBBLE_LOCK_MESSAGE_ACTION: 90,
        LABEL_SUBLIST_ACTION: 91,
        DEVICE_CAPABILITIES_V2: 92,
        CTWA_MESSAGE_RECEIVED_ACTION: 93,
        SHARED_DEVICE_ALLOWLIST_ACTION: 94,
        CONTACT_MANAGER_METADATA_ACTION: 95,
        BUSINESS_FOLDER_ACTIVATION_ACTION: 96,
        GROUP_HISTORY_TOGGLE_ACTION: 97,
        BB_PRO_PENDING_CUSTOMER_BASE_ACTION: 98,
        COMMUNITY_NESTING_STATE_ACTION: 99,
        SHARED_DEVICE_SECRET_ACTION: 100,
        HATCH_CVM_SECRET_ACTION: 101,
        BUSINESS_FOLDER_CHAT_PREFERENCE_ACTION: 102,
        TEE_CLUSTER_ASSIGNMENT_ACTION: 103,
        CHANNELS_FOLDER_CHAT_PREFERENCE_ACTION: 104,
        LABEL_SCHEDULE_ACTION: 105,
        SHARE_OWN_PN: 10001,
        BUSINESS_BROADCAST_ACTION: 10002,
        AI_THREAD_DELETE_ACTION: 10003,
      }),
      d = s({ REGULAR: 0, SCHEDULED_CALL: 1, VOICE_CHAT: 2 }),
      m = s({ NONE: 0, SCHEDULED: 1, PRIVACY: 2, LIGHTWEIGHT: 3 }),
      p = s({
        CONNECTED: 0,
        REJECTED: 1,
        CANCELLED: 2,
        ACCEPTEDELSEWHERE: 3,
        MISSED: 4,
        INVALID: 5,
        UNAVAILABLE: 6,
        UPCOMING: 7,
        FAILED: 8,
        ABANDONED: 9,
        ONGOING: 10,
      }),
      _ = s({ PLATFORM_DEFAULT: 0, NESTED: 1, UNNESTED: 2 }),
      f = s({
        CHANNELS_FOLDER_CHAT_PREFERENCE_UNKNOWN: 0,
        CHANNELS_FOLDER_CHAT_PREFERENCE_FOLDER_ONLY: 1,
        CHANNELS_FOLDER_CHAT_PREFERENCE_ALL_CHATS: 2,
      }),
      g = s({
        BUSINESS_FOLDER_CHAT_PREFERENCE_UNKNOWN: 0,
        BUSINESS_FOLDER_CHAT_PREFERENCE_NONE: 1,
        BUSINESS_FOLDER_CHAT_PREFERENCE_INBOX: 2,
        BUSINESS_FOLDER_CHAT_PREFERENCE_BUSINESS: 3,
      }),
      h = s({
        GROUP_HISTORY_TOGGLE_MODE_UNKNOWN: 0,
        GROUP_HISTORY_TOGGLE_MODE_ON: 1,
        GROUP_HISTORY_TOGGLE_MODE_OFF: 2,
      }),
      y = s({ INACTIVE: 0, ACTIVE: 1 }),
      C = s({
        MEDIA_AUTO_DOWNLOAD_QUALITY_UNKNOWN: 0,
        MEDIA_AUTO_DOWNLOAD_QUALITY_STANDARD: 1,
        MEDIA_AUTO_DOWNLOAD_QUALITY_HD: 2,
        MEDIA_AUTO_DOWNLOAD_QUALITY_AUTO: 3,
      }),
      b = s({ MEDIA_QUALITY_UNKNOWN: 0, STANDARD: 1, HD: 2 }),
      v = s({
        DISPLAY_MODE_UNKNOWN: 0,
        ALWAYS: 1,
        NEVER: 2,
        ONLY_WHEN_APP_IS_OPEN: 3,
      }),
      S = s({
        SETTING_KEY_UNKNOWN: 0,
        START_AT_LOGIN: 1,
        MINIMIZE_TO_TRAY: 2,
        LANGUAGE: 3,
        REPLACE_TEXT_WITH_EMOJI: 4,
        BANNER_NOTIFICATION_DISPLAY_MODE: 5,
        UNREAD_COUNTER_BADGE_DISPLAY_MODE: 6,
        IS_MESSAGES_NOTIFICATION_ENABLED: 7,
        IS_CALLS_NOTIFICATION_ENABLED: 8,
        IS_REACTIONS_NOTIFICATION_ENABLED: 9,
        IS_STATUS_REACTIONS_NOTIFICATION_ENABLED: 10,
        IS_TEXT_PREVIEW_FOR_NOTIFICATION_ENABLED: 11,
        DEFAULT_NOTIFICATION_TONE_ID: 12,
        GROUP_DEFAULT_NOTIFICATION_TONE_ID: 13,
        APP_THEME: 14,
        WALLPAPER_ID: 15,
        IS_DOODLE_WALLPAPER_ENABLED: 16,
        FONT_SIZE: 17,
        IS_PHOTOS_AUTODOWNLOAD_ENABLED: 18,
        IS_AUDIOS_AUTODOWNLOAD_ENABLED: 19,
        IS_VIDEOS_AUTODOWNLOAD_ENABLED: 20,
        IS_DOCUMENTS_AUTODOWNLOAD_ENABLED: 21,
        DISABLE_LINK_PREVIEWS: 22,
        NOTIFICATION_TONE_ID: 23,
        MEDIA_UPLOAD_QUALITY: 24,
        IS_SPELL_CHECK_ENABLED: 25,
        IS_ENTER_TO_SEND_ENABLED: 26,
        IS_GROUP_MESSAGE_NOTIFICATION_ENABLED: 27,
        IS_GROUP_REACTIONS_NOTIFICATION_ENABLED: 28,
        IS_STATUS_NOTIFICATION_ENABLED: 29,
        STATUS_NOTIFICATION_TONE_ID: 30,
        SHOULD_PLAY_SOUND_FOR_CALL_NOTIFICATION: 31,
        CHAT_THEME_ID: 32,
        COLOR_SCHEME_ID: 33,
        STOCK_WALLPAPER_IMAGE_ID: 34,
        MEDIA_AUTO_DOWNLOAD_QUALITY: 35,
      }),
      R = s({ PLATFORM_UNKNOWN: 0, WEB: 1, HYBRID: 2, WINDOWS: 3, MAC: 4 }),
      L = s({ DISABLE_CTA: 1 }),
      E = s({ UNDEFINED: 0, ENABLED: 1, DISABLED: 2 }),
      k = s({ UPDATED: 0, CREATED: 1, DELETED: 2 }),
      I = s({
        UNKNOWN: 0,
        INSTRUCTIONS: 1,
        RESPONSE_SETTINGS: 2,
        EXAMPLE_RESPONSES: 3,
        KNOWLEDGE: 4,
        LEAD_GEN: 5,
        HANDOFF_REMOVAL_TIMING: 6,
      }),
      T = s({ MUTED: 0, AI_AGENT: 1, SUGGESTIONS: 2 }),
      D = s({ ENABLED: 0, ENABLED_HAS_LEARNING: 1, DISABLED: 2 }),
      x = s({
        BB_PRO_ACTIVE: 1,
        BB_PRO_COMPLETED: 2,
        BB_PRO_IN_DRAFT: 3,
        BB_PRO_IN_REVIEW: 4,
        BB_PRO_NOT_SENDING: 5,
        BB_PRO_OFF: 6,
        BB_PRO_REJECTED: 7,
        BB_PRO_SCHEDULED: 8,
        BB_PRO_SENDING_LIMITED: 9,
        BB_PRO_PROCESSING: 10,
      }),
      $ = s({ DRAFT: 1, SCHEDULED: 2, PROCESSING: 3, FAILED: 4, SENT: 5 }),
      P = s({ BR_PAY_PRIVACY_POLICY: 0 }),
      N = s({
        DEFAULT_ALL_MESSAGES: 0,
        ALL_MESSAGES: 1,
        HIGHLIGHTS: 2,
        DEFAULT_HIGHLIGHTS: 3,
      }),
      M = s({ ACTIVE: 0, PAUSED: 1, UNLINKED: 2 }),
      w = s({ ACTIVE: 0, INACTIVE: 1 }),
      A = s({ UNSTRUCTURED: 1, STRUCTURED: 2 }),
      F = s({
        ALLOW_LIST: 0,
        DENY_LIST: 1,
        CONTACTS: 2,
        CLOSE_FRIENDS: 3,
        CUSTOM_LIST: 4,
      }),
      O = s({ PERSONALIZED: 0 }),
      B = s({ LID: 1, PN: 2 }),
      W = s({
        NONE: 0,
        UNREAD: 1,
        GROUPS: 2,
        FAVORITES: 3,
        PREDEFINED: 4,
        CUSTOM: 5,
        COMMUNITY: 6,
        SERVER_ASSIGNED: 7,
        DRAFTED: 8,
        AI_HANDOFF: 9,
        CHANNELS: 10,
        AI_RESPONDING: 11,
        ARCHIVED: 12,
        LOCKED: 13,
        INVITES: 14,
        THIRD_PARTY: 15,
        LEAD: 16,
        MENTIONS_AND_REPLIES: 17,
        REQUESTS: 18,
        BUSINESS: 19,
        ONE_ON_ONE: 20,
      }),
      q = s({
        ANDROID: 0,
        SMBA: 1,
        IPHONE: 2,
        SMBI: 3,
        WEB: 4,
        UWP: 5,
        DARWIN: 6,
        IPAD: 7,
        WEAROS: 8,
        WASG: 9,
        WEARM: 10,
        CAPI: 11,
      }),
      U = s({
        STAR_ACTION: "star",
        CONTACT_ACTION: "contact",
        MUTE_ACTION: "mute",
        PIN_ACTION: "pin_v1",
        SECURITY_NOTIFICATION_SETTING: "setting_securityNotification",
        PUSH_NAME_SETTING: "setting_pushName",
        QUICK_REPLY_ACTION: "quick_reply",
        RECENT_EMOJI_WEIGHTS_ACTION: "recent_emoji_weights_action",
        LABEL_MESSAGE_ACTION: "label_message",
        LABEL_EDIT_ACTION: "label_edit",
        LABEL_ASSOCIATION_ACTION: "label_jid",
        LOCALE_SETTING: "setting_locale",
        ARCHIVE_CHAT_ACTION: "archive",
        DELETE_MESSAGE_FOR_ME_ACTION: "deleteMessageForMe",
        KEY_EXPIRATION: "sentinel",
        MARK_CHAT_AS_READ_ACTION: "markChatAsRead",
        CLEAR_CHAT_ACTION: "clearChat",
        DELETE_CHAT_ACTION: "deleteChat",
        UNARCHIVE_CHATS_SETTING: "setting_unarchiveChats",
        PRIMARY_FEATURE: "primary_feature",
        ANDROID_UNSUPPORTED_ACTIONS: "android_unsupported_actions",
        AGENT_ACTION: "deviceAgent",
        SUBSCRIPTION_ACTION: "subscription",
        USER_STATUS_MUTE_ACTION: "userStatusMute",
        TIME_FORMAT_ACTION: "time_format",
        NUX_ACTION: "nux",
        PRIMARY_VERSION_ACTION: "primary_version",
        STICKER_ACTION: "favoriteSticker",
        REMOVE_RECENT_STICKER_ACTION: "removeRecentSticker",
        CHAT_ASSIGNMENT: "agentChatAssignment",
        CHAT_ASSIGNMENT_OPENED_STATUS: "agentChatAssignmentOpenedStatus",
        PN_FOR_LID_CHAT_ACTION: "pnForLidChat",
        MARKETING_MESSAGE_ACTION: "marketingMessage",
        MARKETING_MESSAGE_BROADCAST_ACTION: "marketingMessageBroadcast",
        EXTERNAL_WEB_BETA_ACTION: "external_web_beta",
        PRIVACY_SETTING_RELAY_ALL_CALLS: "setting_relayAllCalls",
        CALL_LOG_ACTION: "call_log",
        UGC_BOT: "ugc_bot",
        STATUS_PRIVACY: "status_privacy",
        BOT_WELCOME_REQUEST_ACTION: "bot_welcome_request",
        DELETE_INDIVIDUAL_CALL_LOG: "delete_individual_call_log",
        LABEL_REORDERING_ACTION: "label_reordering",
        PAYMENT_INFO_ACTION: "payment_info",
        CUSTOM_PAYMENT_METHODS_ACTION: "custom_payment_methods",
        LOCK_CHAT_ACTION: "lock",
        CHAT_LOCK_SETTINGS: "setting_chatLock",
        WAMO_USER_IDENTIFIER_ACTION: "generated_wui",
        PRIVACY_SETTING_DISABLE_LINK_PREVIEWS_ACTION:
          "setting_disableLinkPreviews",
        DEVICE_CAPABILITIES: "device_capabilities",
        NOTE_EDIT_ACTION: "note_edit",
        FAVORITES_ACTION: "favorites",
        MERCHANT_PAYMENT_PARTNER_ACTION: "merchant_payment_partner",
        WAFFLE_ACCOUNT_LINK_STATE_ACTION: "waffle_account_link_state",
        USERNAME_CHAT_START_MODE: "usernameChatStartMode",
        NOTIFICATION_ACTIVITY_SETTING_ACTION: "notificationActivitySetting",
        LID_CONTACT_ACTION: "lid_contact",
        CTWA_PER_CUSTOMER_DATA_SHARING_ACTION: "ctwaPerCustomerDataSharing",
        PAYMENT_TOS_ACTION: "payment_tos",
        PRIVACY_SETTING_CHANNELS_PERSONALISED_RECOMMENDATION_ACTION:
          "setting_channels_personalised_recommendation_optout",
        BUSINESS_BROADCAST_ASSOCIATION_ACTION: "broadcast_jid",
        DETECTED_OUTCOMES_STATUS_ACTION: "detected_outcomes_status_action",
        MAIBA_AI_FEATURES_CONTROL_ACTION: "maiba_ai_features_control",
        BUSINESS_BROADCAST_LIST_ACTION: "business_broadcast_list",
        MUSIC_USER_ID_ACTION: "music_user_id",
        STATUS_POST_OPT_IN_NOTIFICATION_PREFERENCES_ACTION:
          "status_post_opt_in_notification_preferences_action",
        AVATAR_UPDATED_ACTION: "avatar_updated_action",
        GALAXY_FLOW_ACTION: "galaxy_flow_action",
        PRIVATE_PROCESSING_SETTING_ACTION: "private_processing_setting",
        NEWSLETTER_SAVED_INTERESTS_ACTION: "newsletter_saved_interests",
        AI_THREAD_RENAME_ACTION: "ai_thread_rename",
        INTERACTIVE_MESSAGE_ACTION: "interactive_message_action",
        SETTINGS_SYNC_ACTION: "settings_sync",
        OUT_CONTACT_ACTION: "out_contact",
        NCT_SALT_SYNC_ACTION: "nct_salt_sync",
        BUSINESS_BROADCAST_CAMPAIGN_ACTION: "business_broadcast_campaign",
        BUSINESS_BROADCAST_INSIGHTS_ACTION: "business_broadcast_insights_sync",
        CUSTOMER_DATA_ACTION: "customer_data",
        SUBSCRIPTIONS_SYNC_V2_ACTION: "subscriptions_sync_v2",
        THREAD_PIN_ACTION: "thread_pin",
        AUTO_ORGANIZE_BUSINESS_CHAT_SETTING: "setting_autoOrganizeBusinessChat",
        BIZ_AI_SETTINGS_NUDGE_ACTION: "biz_ai_settings_nudge",
        COEX_V2_VERSION_ACTION: "coexV2Version",
        WASA_ROOT_SECRET_ACTION: "wasa_root_secret",
        BUBBLE_LOCK_MESSAGE_ACTION: "lock_message",
        LABEL_SUBLIST_ACTION: "label_sublist",
        DEVICE_CAPABILITIES_V2: "device_capabilities_v2",
        CTWA_MESSAGE_RECEIVED_ACTION: "ctwa_message_received",
        SHARED_DEVICE_ALLOWLIST_ACTION: "shared_device_allowlist",
        CONTACT_MANAGER_METADATA_ACTION: "contact_manager_metadata",
        BUSINESS_FOLDER_ACTIVATION_ACTION: "business_folder_activation",
        GROUP_HISTORY_TOGGLE_ACTION: "group_history_toggle",
        BB_PRO_PENDING_CUSTOMER_BASE_ACTION:
          "bb_pro_pending_customer_base_action",
        COMMUNITY_NESTING_STATE_ACTION: "community_nesting_state",
        SHARED_DEVICE_SECRET_ACTION: "shared_device_secret",
        HATCH_CVM_SECRET_ACTION: "hatch_cvm_secret",
        BUSINESS_FOLDER_CHAT_PREFERENCE_ACTION:
          "business_folder_chat_preference",
        TEE_CLUSTER_ASSIGNMENT_ACTION: "tee_cluster_assignment",
        CHANNELS_FOLDER_CHAT_PREFERENCE_ACTION:
          "channels_folder_chat_preference",
        LABEL_SCHEDULE_ACTION: "label_schedule",
        SHARE_OWN_PN: "shareOwnPn",
        BUSINESS_BROADCAST_ACTION: "broadcast",
        AI_THREAD_DELETE_ACTION: "ai_thread_delete",
      });
    function V(e) {
      return e === c.STAR_ACTION
        ? u.REGULAR_HIGH
        : e === c.CONTACT_ACTION
          ? u.CRITICAL_UNBLOCK_LOW
          : e === c.MUTE_ACTION
            ? u.REGULAR_HIGH
            : e === c.PIN_ACTION
              ? u.REGULAR_LOW
              : e === c.SECURITY_NOTIFICATION_SETTING ||
                  e === c.PUSH_NAME_SETTING
                ? u.CRITICAL_BLOCK
                : e === c.QUICK_REPLY_ACTION
                  ? u.REGULAR
                  : e === c.RECENT_EMOJI_WEIGHTS_ACTION
                    ? u.REGULAR_LOW
                    : e === c.LABEL_MESSAGE_ACTION ||
                        e === c.LABEL_EDIT_ACTION ||
                        e === c.LABEL_ASSOCIATION_ACTION
                      ? u.REGULAR
                      : e === c.LOCALE_SETTING
                        ? u.CRITICAL_BLOCK
                        : e === c.ARCHIVE_CHAT_ACTION
                          ? u.REGULAR_LOW
                          : e === c.DELETE_MESSAGE_FOR_ME_ACTION
                            ? u.REGULAR_HIGH
                            : e === c.KEY_EXPIRATION ||
                                e === c.MARK_CHAT_AS_READ_ACTION
                              ? u.REGULAR_LOW
                              : e === c.CLEAR_CHAT_ACTION ||
                                  e === c.DELETE_CHAT_ACTION
                                ? u.REGULAR_HIGH
                                : e === c.UNARCHIVE_CHATS_SETTING
                                  ? u.REGULAR_LOW
                                  : e === c.PRIMARY_FEATURE
                                    ? u.REGULAR
                                    : e === c.ANDROID_UNSUPPORTED_ACTIONS
                                      ? u.REGULAR_LOW
                                      : e === c.AGENT_ACTION ||
                                          e === c.SUBSCRIPTION_ACTION
                                        ? u.REGULAR
                                        : e === c.USER_STATUS_MUTE_ACTION
                                          ? u.REGULAR_HIGH
                                          : e === c.TIME_FORMAT_ACTION ||
                                              e === c.NUX_ACTION ||
                                              e === c.PRIMARY_VERSION_ACTION ||
                                              e === c.STICKER_ACTION ||
                                              e ===
                                                c.REMOVE_RECENT_STICKER_ACTION
                                            ? u.REGULAR_LOW
                                            : e === c.CHAT_ASSIGNMENT ||
                                                e ===
                                                  c.CHAT_ASSIGNMENT_OPENED_STATUS ||
                                                e ===
                                                  c.PN_FOR_LID_CHAT_ACTION ||
                                                e ===
                                                  c.MARKETING_MESSAGE_ACTION ||
                                                e ===
                                                  c.MARKETING_MESSAGE_BROADCAST_ACTION ||
                                                e ===
                                                  c.EXTERNAL_WEB_BETA_ACTION ||
                                                e ===
                                                  c.PRIVACY_SETTING_RELAY_ALL_CALLS ||
                                                e === c.CALL_LOG_ACTION
                                              ? u.REGULAR
                                              : e === c.UGC_BOT ||
                                                  e === c.STATUS_PRIVACY
                                                ? u.REGULAR_HIGH
                                                : e ===
                                                    c.BOT_WELCOME_REQUEST_ACTION
                                                  ? u.REGULAR_LOW
                                                  : e ===
                                                        c.DELETE_INDIVIDUAL_CALL_LOG ||
                                                      e ===
                                                        c.LABEL_REORDERING_ACTION
                                                    ? u.REGULAR
                                                    : e ===
                                                          c.PAYMENT_INFO_ACTION ||
                                                        e ===
                                                          c.CUSTOM_PAYMENT_METHODS_ACTION ||
                                                        e ===
                                                          c.LOCK_CHAT_ACTION ||
                                                        e ===
                                                          c.CHAT_LOCK_SETTINGS
                                                      ? u.REGULAR_LOW
                                                      : e ===
                                                          c.WAMO_USER_IDENTIFIER_ACTION
                                                        ? u.CRITICAL_BLOCK
                                                        : e ===
                                                            c.PRIVACY_SETTING_DISABLE_LINK_PREVIEWS_ACTION
                                                          ? u.REGULAR
                                                          : e ===
                                                                c.DEVICE_CAPABILITIES ||
                                                              e ===
                                                                c.NOTE_EDIT_ACTION
                                                            ? u.REGULAR_LOW
                                                            : e ===
                                                                c.FAVORITES_ACTION
                                                              ? u.REGULAR_HIGH
                                                              : e ===
                                                                  c.MERCHANT_PAYMENT_PARTNER_ACTION
                                                                ? u.REGULAR_LOW
                                                                : e ===
                                                                    c.WAFFLE_ACCOUNT_LINK_STATE_ACTION
                                                                  ? u.REGULAR_HIGH
                                                                  : e ===
                                                                        c.USERNAME_CHAT_START_MODE ||
                                                                      e ===
                                                                        c.NOTIFICATION_ACTIVITY_SETTING_ACTION
                                                                    ? u.REGULAR
                                                                    : e ===
                                                                        c.LID_CONTACT_ACTION
                                                                      ? u.CRITICAL_UNBLOCK_LOW
                                                                      : e ===
                                                                          c.CTWA_PER_CUSTOMER_DATA_SHARING_ACTION
                                                                        ? u.REGULAR_HIGH
                                                                        : e ===
                                                                            c.PAYMENT_TOS_ACTION
                                                                          ? u.REGULAR_LOW
                                                                          : e ===
                                                                                c.PRIVACY_SETTING_CHANNELS_PERSONALISED_RECOMMENDATION_ACTION ||
                                                                              e ===
                                                                                c.BUSINESS_BROADCAST_ASSOCIATION_ACTION ||
                                                                              e ===
                                                                                c.DETECTED_OUTCOMES_STATUS_ACTION
                                                                            ? u.REGULAR
                                                                            : e ===
                                                                                c.MAIBA_AI_FEATURES_CONTROL_ACTION
                                                                              ? u.REGULAR_HIGH
                                                                              : e ===
                                                                                    c.BUSINESS_BROADCAST_LIST_ACTION ||
                                                                                  e ===
                                                                                    c.MUSIC_USER_ID_ACTION
                                                                                ? u.REGULAR
                                                                                : e ===
                                                                                    c.STATUS_POST_OPT_IN_NOTIFICATION_PREFERENCES_ACTION
                                                                                  ? u.REGULAR_HIGH
                                                                                  : e ===
                                                                                        c.AVATAR_UPDATED_ACTION ||
                                                                                      e ===
                                                                                        c.GALAXY_FLOW_ACTION
                                                                                    ? u.REGULAR
                                                                                    : e ===
                                                                                        c.PRIVATE_PROCESSING_SETTING_ACTION
                                                                                      ? u.REGULAR_HIGH
                                                                                      : e ===
                                                                                          c.NEWSLETTER_SAVED_INTERESTS_ACTION
                                                                                        ? u.REGULAR
                                                                                        : e ===
                                                                                              c.AI_THREAD_RENAME_ACTION ||
                                                                                            e ===
                                                                                              c.INTERACTIVE_MESSAGE_ACTION ||
                                                                                            e ===
                                                                                              c.SETTINGS_SYNC_ACTION ||
                                                                                            e ===
                                                                                              c.OUT_CONTACT_ACTION
                                                                                          ? u.REGULAR_LOW
                                                                                          : e ===
                                                                                              c.NCT_SALT_SYNC_ACTION
                                                                                            ? u.REGULAR_HIGH
                                                                                            : e ===
                                                                                                  c.BUSINESS_BROADCAST_CAMPAIGN_ACTION ||
                                                                                                e ===
                                                                                                  c.BUSINESS_BROADCAST_INSIGHTS_ACTION
                                                                                              ? u.REGULAR
                                                                                              : e ===
                                                                                                  c.CUSTOMER_DATA_ACTION
                                                                                                ? u.REGULAR_LOW
                                                                                                : e ===
                                                                                                    c.SUBSCRIPTIONS_SYNC_V2_ACTION
                                                                                                  ? u.REGULAR
                                                                                                  : e ===
                                                                                                        c.THREAD_PIN_ACTION ||
                                                                                                      e ===
                                                                                                        c.AUTO_ORGANIZE_BUSINESS_CHAT_SETTING
                                                                                                    ? u.REGULAR_LOW
                                                                                                    : e ===
                                                                                                        c.BIZ_AI_SETTINGS_NUDGE_ACTION
                                                                                                      ? u.REGULAR_HIGH
                                                                                                      : e ===
                                                                                                          c.COEX_V2_VERSION_ACTION
                                                                                                        ? u.REGULAR_LOW
                                                                                                        : e ===
                                                                                                            c.WASA_ROOT_SECRET_ACTION
                                                                                                          ? u.REGULAR_HIGH
                                                                                                          : e ===
                                                                                                              c.BUBBLE_LOCK_MESSAGE_ACTION
                                                                                                            ? u.REGULAR_LOW
                                                                                                            : e ===
                                                                                                                c.LABEL_SUBLIST_ACTION
                                                                                                              ? u.REGULAR
                                                                                                              : e ===
                                                                                                                  c.DEVICE_CAPABILITIES_V2
                                                                                                                ? u.REGULAR_LOW
                                                                                                                : e ===
                                                                                                                    c.CTWA_MESSAGE_RECEIVED_ACTION
                                                                                                                  ? u.REGULAR
                                                                                                                  : e ===
                                                                                                                      c.SHARED_DEVICE_ALLOWLIST_ACTION
                                                                                                                    ? u.REGULAR_HIGH
                                                                                                                    : e ===
                                                                                                                          c.CONTACT_MANAGER_METADATA_ACTION ||
                                                                                                                        e ===
                                                                                                                          c.BUSINESS_FOLDER_ACTIVATION_ACTION ||
                                                                                                                        e ===
                                                                                                                          c.GROUP_HISTORY_TOGGLE_ACTION ||
                                                                                                                        e ===
                                                                                                                          c.BB_PRO_PENDING_CUSTOMER_BASE_ACTION ||
                                                                                                                        e ===
                                                                                                                          c.COMMUNITY_NESTING_STATE_ACTION
                                                                                                                      ? u.REGULAR_LOW
                                                                                                                      : e ===
                                                                                                                            c.SHARED_DEVICE_SECRET_ACTION ||
                                                                                                                          e ===
                                                                                                                            c.HATCH_CVM_SECRET_ACTION
                                                                                                                        ? u.REGULAR_HIGH
                                                                                                                        : e ===
                                                                                                                            c.BUSINESS_FOLDER_CHAT_PREFERENCE_ACTION
                                                                                                                          ? u.REGULAR_LOW
                                                                                                                          : e ===
                                                                                                                              c.TEE_CLUSTER_ASSIGNMENT_ACTION
                                                                                                                            ? u.REGULAR_HIGH
                                                                                                                            : e ===
                                                                                                                                c.CHANNELS_FOLDER_CHAT_PREFERENCE_ACTION
                                                                                                                              ? u.REGULAR_LOW
                                                                                                                              : e ===
                                                                                                                                    c.LABEL_SCHEDULE_ACTION ||
                                                                                                                                  e ===
                                                                                                                                    c.SHARE_OWN_PN ||
                                                                                                                                  e ===
                                                                                                                                    c.BUSINESS_BROADCAST_ACTION
                                                                                                                                ? u.REGULAR
                                                                                                                                : e ===
                                                                                                                                    c.AI_THREAD_DELETE_ACTION
                                                                                                                                  ? u.REGULAR_HIGH
                                                                                                                                  : (function () {
                                                                                                                                      throw Error(
                                                                                                                                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                                                                                                                          e,
                                                                                                                                      );
                                                                                                                                    })();
    }
    var H = s({
        REGULAR: "regular",
        REGULAR_LOW: "regular_low",
        REGULAR_HIGH: "regular_high",
        CRITICAL_BLOCK: "critical_block",
        CRITICAL_UNBLOCK_LOW: "critical_unblock_low",
      }),
      G = {},
      z = {},
      j = {},
      K = {},
      Q = {},
      X = {},
      Y = {},
      J = {},
      Z = {},
      ee = {},
      te = {},
      ne = {},
      re = {},
      oe = {},
      ae = {},
      ie = {},
      le = {},
      se = {},
      ue = {},
      ce = {},
      de = {},
      me = {},
      pe = {},
      _e = {},
      fe = {},
      ge = {},
      he = {},
      ye = {},
      Ce = {},
      be = {},
      ve = {},
      Se = {},
      Re = {},
      Le = {},
      Ee = {},
      ke = {},
      Ie = {},
      Te = {},
      De = {},
      xe = {},
      $e = {},
      Pe = {},
      Ne = {},
      Me = {},
      we = {},
      Ae = {},
      Fe = {},
      Oe = {},
      Be = {},
      We = {},
      qe = {},
      Ue = {},
      Ve = {},
      He = {},
      Ge = {},
      ze = {},
      je = {},
      Ke = {},
      Qe = {},
      Xe = {},
      Ye = {},
      Je = {},
      Ze = {},
      et = {},
      tt = {},
      nt = {},
      rt = {},
      ot = {},
      at = {},
      it = {},
      lt = {},
      st = {},
      ut = {},
      ct = {},
      dt = {},
      mt = {},
      pt = {},
      _t = {},
      ft = {},
      gt = {},
      ht = {},
      yt = {},
      Ct = {},
      bt = {},
      vt = {},
      St = {},
      Rt = {},
      Lt = {},
      Et = {},
      kt = {},
      It = {},
      Tt = {},
      Dt = {},
      xt = {},
      $t = {},
      Pt = {},
      Nt = {},
      Mt = {},
      wt = {},
      At = {},
      Ft = {},
      Ot = {},
      Bt = {},
      Wt = {},
      qt = {},
      Ut = {},
      Vt = {},
      Ht = {},
      Gt = {},
      zt = {},
      jt = {},
      Kt = {};
    ((G.name = "RecentEmojiWeight"),
      (G.internalSpec = {
        emoji: [1, (e = o("WAProtoConst")).TYPES.STRING],
        weight: [2, e.TYPES.FLOAT],
      }),
      (z.name = "StickerAudio"),
      (z.internalSpec = {
        url: [1, e.TYPES.STRING],
        mimetype: [2, e.TYPES.STRING],
        fileSha256: [3, e.TYPES.BYTES],
        fileLength: [4, e.TYPES.UINT64],
        seconds: [5, e.TYPES.UINT32],
        mediaKey: [7, e.TYPES.BYTES],
        fileEncSha256: [8, e.TYPES.BYTES],
        directPath: [9, e.TYPES.STRING],
        mediaKeyTimestamp: [10, e.TYPES.INT64],
        waveform: [19, e.TYPES.BYTES],
      }),
      (j.name = "CallLogRecord"),
      (j.internalSpec = {
        callResult: [1, e.TYPES.ENUM, p],
        isDndMode: [2, e.TYPES.BOOL],
        silenceReason: [3, e.TYPES.ENUM, m],
        duration: [4, e.TYPES.INT64],
        startTime: [5, e.TYPES.INT64],
        isIncoming: [6, e.TYPES.BOOL],
        isVideo: [7, e.TYPES.BOOL],
        isCallLink: [8, e.TYPES.BOOL],
        callLinkToken: [9, e.TYPES.STRING],
        scheduledCallId: [10, e.TYPES.STRING],
        callId: [11, e.TYPES.STRING],
        callCreatorJid: [12, e.TYPES.STRING],
        groupJid: [13, e.TYPES.STRING],
        participants: [14, e.FLAGS.REPEATED | e.TYPES.MESSAGE, K],
        callType: [15, e.TYPES.ENUM, d],
      }),
      (K.name = "CallLogRecord$ParticipantInfo"),
      (K.internalSpec = {
        userJid: [1, e.TYPES.STRING],
        callResult: [2, e.TYPES.ENUM, p],
        guestInfo: [3, e.TYPES.MESSAGE, Q],
      }),
      (Q.name = "CallLogRecord$GuestInfo"),
      (Q.internalSpec = { pushName: [1, e.TYPES.STRING] }),
      (X.name = "SyncActionValue"),
      (X.internalSpec = {
        timestamp: [1, e.TYPES.INT64],
        starAction: [2, e.TYPES.MESSAGE, zt],
        contactAction: [3, e.TYPES.MESSAGE, Gt],
        muteAction: [4, e.TYPES.MESSAGE, Wt],
        pinAction: [5, e.TYPES.MESSAGE, Bt],
        pushNameSetting: [7, e.TYPES.MESSAGE, Ot],
        quickReplyAction: [8, e.TYPES.MESSAGE, At],
        recentEmojiWeightsAction: [11, e.TYPES.MESSAGE, Pt],
        labelEditAction: [14, e.TYPES.MESSAGE, Nt],
        labelAssociationAction: [15, e.TYPES.MESSAGE, wt],
        localeSetting: [16, e.TYPES.MESSAGE, Ft],
        archiveChatAction: [17, e.TYPES.MESSAGE, $t],
        deleteMessageForMeAction: [18, e.TYPES.MESSAGE, xt],
        keyExpiration: [19, e.TYPES.MESSAGE, Rt],
        markChatAsReadAction: [20, e.TYPES.MESSAGE, Dt],
        clearChatAction: [21, e.TYPES.MESSAGE, Tt],
        deleteChatAction: [22, e.TYPES.MESSAGE, It],
        unarchiveChatsSetting: [23, e.TYPES.MESSAGE, kt],
        primaryFeature: [24, e.TYPES.MESSAGE, St],
        androidUnsupportedActions: [26, e.TYPES.MESSAGE, vt],
        agentAction: [27, e.TYPES.MESSAGE, bt],
        subscriptionAction: [28, e.TYPES.MESSAGE, Ct],
        userStatusMuteAction: [29, e.TYPES.MESSAGE, yt],
        timeFormatAction: [30, e.TYPES.MESSAGE, ht],
        nuxAction: [31, e.TYPES.MESSAGE, gt],
        primaryVersionAction: [32, e.TYPES.MESSAGE, ft],
        stickerAction: [33, e.TYPES.MESSAGE, pt],
        removeRecentStickerAction: [34, e.TYPES.MESSAGE, _t],
        chatAssignment: [35, e.TYPES.MESSAGE, mt],
        chatAssignmentOpenedStatus: [36, e.TYPES.MESSAGE, dt],
        pnForLidChatAction: [37, e.TYPES.MESSAGE, ct],
        marketingMessageAction: [38, e.TYPES.MESSAGE, st],
        marketingMessageBroadcastAction: [39, e.TYPES.MESSAGE, lt],
        externalWebBetaAction: [40, e.TYPES.MESSAGE, it],
        privacySettingRelayAllCalls: [41, e.TYPES.MESSAGE, ot],
        callLogAction: [42, e.TYPES.MESSAGE, rt],
        ugcBot: [43, e.TYPES.MESSAGE, nt],
        statusPrivacy: [44, e.TYPES.MESSAGE, et],
        botWelcomeRequestAction: [45, e.TYPES.MESSAGE, Ye],
        deleteIndividualCallLog: [46, e.TYPES.MESSAGE, Xe],
        labelReorderingAction: [47, e.TYPES.MESSAGE, Qe],
        paymentInfoAction: [48, e.TYPES.MESSAGE, Ke],
        customPaymentMethodsAction: [49, e.TYPES.MESSAGE, Ge],
        lockChatAction: [50, e.TYPES.MESSAGE, He],
        chatLockSettings: [
          51,
          e.TYPES.MESSAGE,
          o("WAWebProtobufsChatLockSettings.pb").ChatLockSettingsSpec,
        ],
        wamoUserIdentifierAction: [52, e.TYPES.MESSAGE, Ue],
        privacySettingDisableLinkPreviewsAction: [53, e.TYPES.MESSAGE, qe],
        deviceCapabilities: [
          54,
          e.TYPES.MESSAGE,
          o("WAWebProtobufsDeviceCapabilities.pb").DeviceCapabilitiesSpec,
        ],
        noteEditAction: [55, e.TYPES.MESSAGE, Be],
        favoritesAction: [56, e.TYPES.MESSAGE, Fe],
        merchantPaymentPartnerAction: [57, e.TYPES.MESSAGE, Ae],
        waffleAccountLinkStateAction: [58, e.TYPES.MESSAGE, we],
        usernameChatStartMode: [59, e.TYPES.MESSAGE, ut],
        notificationActivitySettingAction: [60, e.TYPES.MESSAGE, Me],
        lidContactAction: [61, e.TYPES.MESSAGE, Ne],
        ctwaPerCustomerDataSharingAction: [62, e.TYPES.MESSAGE, $e],
        paymentTosAction: [63, e.TYPES.MESSAGE, xe],
        privacySettingChannelsPersonalisedRecommendationAction: [
          64,
          e.TYPES.MESSAGE,
          We,
        ],
        detectedOutcomesStatusAction: [66, e.TYPES.MESSAGE, at],
        maibaAiFeaturesControlAction: [68, e.TYPES.MESSAGE, Ee],
        businessBroadcastListAction: [69, e.TYPES.MESSAGE, Te],
        musicUserIdAction: [70, e.TYPES.MESSAGE, Ze],
        statusPostOptInNotificationPreferencesAction: [71, e.TYPES.MESSAGE, Re],
        avatarUpdatedAction: [72, e.TYPES.MESSAGE, Se],
        privateProcessingSettingAction: [74, e.TYPES.MESSAGE, ve],
        newsletterSavedInterestsAction: [75, e.TYPES.MESSAGE, Je],
        aiThreadRenameAction: [76, e.TYPES.MESSAGE, be],
        interactiveMessageAction: [77, e.TYPES.MESSAGE, ye],
        settingsSyncAction: [78, e.TYPES.MESSAGE, fe],
        outContactAction: [79, e.TYPES.MESSAGE, Pe],
        nctSaltSyncAction: [80, e.TYPES.MESSAGE, he],
        businessBroadcastCampaignAction: [81, e.TYPES.MESSAGE, Ie],
        businessBroadcastInsightsAction: [82, e.TYPES.MESSAGE, _e],
        customerDataAction: [83, e.TYPES.MESSAGE, pe],
        subscriptionsSyncV2Action: [84, e.TYPES.MESSAGE, ue],
        threadPinAction: [85, e.TYPES.MESSAGE, Ce],
        autoOrganizeBusinessChatSetting: [86, e.TYPES.MESSAGE, ge],
        bizAiSettingsNudgeAction: [87, e.TYPES.MESSAGE, Le],
        coexV2VersionAction: [88, e.TYPES.MESSAGE, se],
        wasaRootSecretAction: [89, e.TYPES.MESSAGE, ie],
        bubbleLockMessageAction: [90, e.TYPES.MESSAGE, Ve],
        labelSublistAction: [91, e.TYPES.MESSAGE, Mt],
        deviceCapabilitiesV2: [
          92,
          e.TYPES.MESSAGE,
          o("WAWebProtobufsDeviceCapabilities.pb").DeviceCapabilitiesSpec,
        ],
        ctwaMessageReceivedAction: [93, e.TYPES.MESSAGE, oe],
        sharedDeviceAllowlistAction: [94, e.TYPES.MESSAGE, Ht],
        contactManagerMetadataAction: [95, e.TYPES.MESSAGE, me],
        businessFolderActivationAction: [96, e.TYPES.MESSAGE, re],
        groupHistoryToggleAction: [97, e.TYPES.MESSAGE, ne],
        bbProPendingCustomerBaseAction: [98, e.TYPES.MESSAGE, J],
        communityNestingStateAction: [99, e.TYPES.MESSAGE, Y],
        sharedDeviceSecretAction: [100, e.TYPES.MESSAGE, Vt],
        hatchCvmSecretAction: [101, e.TYPES.MESSAGE, ae],
        businessFolderChatPreferenceAction: [102, e.TYPES.MESSAGE, te],
        teeClusterAssignmentAction: [103, e.TYPES.MESSAGE, ee],
        channelsFolderChatPreferenceAction: [104, e.TYPES.MESSAGE, Z],
        labelScheduleAction: [105, e.TYPES.MESSAGE, qt],
      }),
      (Y.name = "SyncActionValue$CommunityNestingStateAction"),
      (Y.internalSpec = { nestingState: [1, e.TYPES.ENUM, _] }),
      (J.name = "SyncActionValue$BBProPendingCustomerBaseAction"),
      (J.internalSpec = { pending: [1, e.TYPES.BOOL] }),
      (Z.name = "SyncActionValue$ChannelsFolderChatPreferenceAction"),
      (Z.internalSpec = { preference: [1, e.TYPES.ENUM, f] }),
      (ee.name = "SyncActionValue$TeeClusterAssignmentAction"),
      (ee.internalSpec = {
        clusterId: [1, e.TYPES.BYTES],
        membershipPublicKey: [2, e.TYPES.BYTES],
        tier: [3, e.TYPES.STRING],
      }),
      (te.name = "SyncActionValue$BusinessFolderChatPreferenceAction"),
      (te.internalSpec = { preference: [1, e.TYPES.ENUM, g] }),
      (ne.name = "SyncActionValue$GroupHistoryToggleAction"),
      (ne.internalSpec = { groupHistoryToggleMode: [1, e.TYPES.ENUM, h] }),
      (re.name = "SyncActionValue$BusinessFolderActivationAction"),
      (re.internalSpec = { activated: [1, e.TYPES.BOOL] }),
      (oe.name = "SyncActionValue$CtwaMessageReceivedAction"),
      (oe.internalSpec = { isCtwaMessageReceived: [1, e.TYPES.BOOL] }),
      (ae.name = "SyncActionValue$HatchCVMSecretAction"),
      (ae.internalSpec = {
        secret: [1, e.TYPES.BYTES],
        generation: [2, e.TYPES.INT64],
      }),
      (ie.name = "SyncActionValue$WASARootSecretAction"),
      (ie.internalSpec = {
        secrets: [1, e.FLAGS.REPEATED | e.TYPES.MESSAGE, le],
      }),
      (le.name = "SyncActionValue$WASARootSecretAction$RootSecretEntry"),
      (le.internalSpec = {
        id: [1, e.TYPES.STRING],
        rootSecret: [2, e.TYPES.BYTES],
        epoch: [3, e.TYPES.INT64],
        status: [4, e.TYPES.ENUM, y],
      }),
      (se.name = "SyncActionValue$CoexV2VersionAction"),
      (se.internalSpec = { version: [1, e.TYPES.UINT64] }),
      (ue.name = "SyncActionValue$SubscriptionsSyncV2Action"),
      (ue.internalSpec = {
        subscriptions: [1, e.FLAGS.REPEATED | e.TYPES.MESSAGE, de],
        paidFeature: [2, e.FLAGS.REPEATED | e.TYPES.MESSAGE, ce],
      }),
      (ce.name = "SyncActionValue$SubscriptionsSyncV2Action$PaidFeature"),
      (ce.internalSpec = {
        name: [1, e.TYPES.STRING],
        enabled: [2, e.TYPES.BOOL],
        limit: [3, e.TYPES.INT32],
        expirationTime: [4, e.TYPES.INT64],
      }),
      (de.name = "SyncActionValue$SubscriptionsSyncV2Action$SubscriptionInfo"),
      (de.internalSpec = {
        id: [1, e.TYPES.STRING],
        tier: [2, e.TYPES.INT32],
        status: [3, e.TYPES.STRING],
        startTime: [4, e.TYPES.INT64],
        endTime: [5, e.TYPES.INT64],
        isPlatformChanged: [6, e.TYPES.BOOL],
        source: [7, e.TYPES.STRING],
        creationTime: [8, e.TYPES.INT64],
      }),
      (me.name = "SyncActionValue$ContactManagerMetadataAction"),
      (me.internalSpec = { isHidden: [1, e.TYPES.BOOL] }),
      (pe.name = "SyncActionValue$CustomerDataAction"),
      (pe.internalSpec = {
        chatJid: [1, e.TYPES.STRING],
        contactType: [2, e.TYPES.INT32],
        email: [3, e.TYPES.STRING],
        altPhoneNumbers: [4, e.TYPES.STRING],
        birthday: [5, e.TYPES.INT64],
        address: [6, e.TYPES.STRING],
        acquisitionSource: [7, e.TYPES.INT32],
        leadStage: [8, e.TYPES.INT32],
        lastOrder: [9, e.TYPES.INT64],
        createdAt: [10, e.TYPES.INT64],
        modifiedAt: [11, e.TYPES.INT64],
      }),
      (_e.name = "SyncActionValue$BusinessBroadcastInsightsAction"),
      (_e.internalSpec = {
        recipientCount: [1, e.TYPES.INT32],
        deliveredCount: [2, e.TYPES.INT32],
        readCount: [3, e.TYPES.INT32],
        repliedCount: [4, e.TYPES.INT32],
        quickReplyCount: [5, e.TYPES.INT32],
      }),
      (fe.name = "SyncActionValue$SettingsSyncAction"),
      (fe.internalSpec = {
        startAtLogin: [1, e.TYPES.BOOL],
        minimizeToTray: [2, e.TYPES.BOOL],
        language: [3, e.TYPES.STRING],
        replaceTextWithEmoji: [4, e.TYPES.BOOL],
        bannerNotificationDisplayMode: [5, e.TYPES.ENUM, v],
        unreadCounterBadgeDisplayMode: [6, e.TYPES.ENUM, v],
        isMessagesNotificationEnabled: [7, e.TYPES.BOOL],
        isCallsNotificationEnabled: [8, e.TYPES.BOOL],
        isReactionsNotificationEnabled: [9, e.TYPES.BOOL],
        isStatusReactionsNotificationEnabled: [10, e.TYPES.BOOL],
        isTextPreviewForNotificationEnabled: [11, e.TYPES.BOOL],
        defaultNotificationToneId: [12, e.TYPES.INT32],
        groupDefaultNotificationToneId: [13, e.TYPES.INT32],
        appTheme: [14, e.TYPES.INT32],
        wallpaperId: [15, e.TYPES.INT32],
        isDoodleWallpaperEnabled: [16, e.TYPES.BOOL],
        fontSize: [17, e.TYPES.INT32],
        isPhotosAutodownloadEnabled: [18, e.TYPES.BOOL],
        isAudiosAutodownloadEnabled: [19, e.TYPES.BOOL],
        isVideosAutodownloadEnabled: [20, e.TYPES.BOOL],
        isDocumentsAutodownloadEnabled: [21, e.TYPES.BOOL],
        disableLinkPreviews: [22, e.TYPES.BOOL],
        notificationToneId: [23, e.TYPES.INT32],
        mediaUploadQuality: [24, e.TYPES.ENUM, b],
        isSpellCheckEnabled: [25, e.TYPES.BOOL],
        isEnterToSendEnabled: [26, e.TYPES.BOOL],
        isGroupMessageNotificationEnabled: [27, e.TYPES.BOOL],
        isGroupReactionsNotificationEnabled: [28, e.TYPES.BOOL],
        isStatusNotificationEnabled: [29, e.TYPES.BOOL],
        statusNotificationToneId: [30, e.TYPES.INT32],
        shouldPlaySoundForCallNotification: [31, e.TYPES.BOOL],
        chatThemeId: [32, e.TYPES.STRING],
        colorSchemeId: [33, e.TYPES.STRING],
        stockWallpaperImageId: [34, e.TYPES.STRING],
        mediaAutoDownloadQuality: [35, e.TYPES.ENUM, C],
      }),
      (ge.name = "SyncActionValue$AutoOrganizeBusinessChatSetting"),
      (ge.internalSpec = { autoOrganize: [1, e.TYPES.BOOL] }),
      (he.name = "SyncActionValue$NctSaltSyncAction"),
      (he.internalSpec = { salt: [1, e.TYPES.BYTES] }),
      (ye.name = "SyncActionValue$InteractiveMessageAction"),
      (ye.internalSpec = {
        type: [1, e.FLAGS.REQUIRED | e.TYPES.ENUM, L],
        agmId: [2, e.TYPES.STRING],
      }),
      (Ce.name = "SyncActionValue$ThreadPinAction"),
      (Ce.internalSpec = { pinned: [1, e.TYPES.BOOL] }),
      (be.name = "SyncActionValue$AiThreadRenameAction"),
      (be.internalSpec = { newTitle: [1, e.TYPES.STRING] }),
      (ve.name = "SyncActionValue$PrivateProcessingSettingAction"),
      (ve.internalSpec = { privateProcessingStatus: [1, e.TYPES.ENUM, E] }),
      (Se.name = "SyncActionValue$AvatarUpdatedAction"),
      (Se.internalSpec = {
        eventType: [1, e.TYPES.ENUM, k],
        recentAvatarStickers: [2, e.FLAGS.REPEATED | e.TYPES.MESSAGE, pt],
      }),
      (Re.name =
        "SyncActionValue$StatusPostOptInNotificationPreferencesAction"),
      (Re.internalSpec = { enabled: [1, e.TYPES.BOOL] }),
      (Le.name = "SyncActionValue$BizAISettingsNudgeAction"),
      (Le.internalSpec = {
        category: [1, e.TYPES.ENUM, I],
        version: [2, e.TYPES.INT64],
        updatedAtMs: [3, e.TYPES.INT64],
      }),
      (Ee.name = "SyncActionValue$MaibaAIFeaturesControlAction"),
      (Ee.internalSpec = {
        aiFeatureStatus: [1, e.TYPES.ENUM, D],
        aiReplyMode: [2, e.TYPES.ENUM, T],
      }),
      (ke.name = "SyncActionValue$BroadcastListParticipant"),
      (ke.internalSpec = {
        lidJid: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        pnJid: [2, e.TYPES.STRING],
      }),
      (Ie.name = "SyncActionValue$BusinessBroadcastCampaignAction"),
      (Ie.internalSpec = {
        deviceId: [1, e.TYPES.INT32],
        adId: [2, e.TYPES.STRING],
        name: [3, e.TYPES.STRING],
        msgId: [4, e.TYPES.STRING],
        broadcastJid: [5, e.TYPES.STRING],
        reservedQuota: [6, e.TYPES.INT32],
        scheduledTimestamp: [7, e.TYPES.INT64],
        createTimestamp: [8, e.TYPES.INT64],
        status: [9, e.TYPES.ENUM, $],
        bbProStatus: [10, e.TYPES.ENUM, x],
        customAudienceFbid: [11, e.TYPES.STRING],
      }),
      (Te.name = "SyncActionValue$BusinessBroadcastListAction"),
      (Te.internalSpec = {
        deleted: [1, e.TYPES.BOOL],
        participants: [2, e.FLAGS.REPEATED | e.TYPES.MESSAGE, ke],
        listName: [3, e.TYPES.STRING],
        labelIds: [4, e.FLAGS.REPEATED | e.TYPES.STRING],
        audienceExpression: [5, e.TYPES.STRING],
        customAudienceFbid: [6, e.TYPES.STRING],
      }),
      (De.name = "SyncActionValue$BusinessBroadcastAssociationAction"),
      (De.internalSpec = { deleted: [1, e.TYPES.BOOL] }),
      (xe.name = "SyncActionValue$PaymentTosAction"),
      (xe.internalSpec = {
        paymentNotice: [1, e.FLAGS.REQUIRED | e.TYPES.ENUM, P],
        accepted: [2, e.FLAGS.REQUIRED | e.TYPES.BOOL],
      }),
      ($e.name = "SyncActionValue$CtwaPerCustomerDataSharingAction"),
      ($e.internalSpec = {
        isCtwaPerCustomerDataSharingEnabled: [1, e.TYPES.BOOL],
      }),
      (Pe.name = "SyncActionValue$OutContactAction"),
      (Pe.internalSpec = {
        fullName: [1, e.TYPES.STRING],
        firstName: [2, e.TYPES.STRING],
      }),
      (Ne.name = "SyncActionValue$LidContactAction"),
      (Ne.internalSpec = {
        fullName: [1, e.TYPES.STRING],
        firstName: [2, e.TYPES.STRING],
        username: [3, e.TYPES.STRING],
        birthday: [4, e.TYPES.STRING],
        nonE2EeType: [5, e.TYPES.INT32],
      }),
      (Me.name = "SyncActionValue$NotificationActivitySettingAction"),
      (Me.internalSpec = { notificationActivitySetting: [1, e.TYPES.ENUM, N] }),
      (we.name = "SyncActionValue$WaffleAccountLinkStateAction"),
      (we.internalSpec = { linkState: [2, e.TYPES.ENUM, M] }),
      (Ae.name = "SyncActionValue$MerchantPaymentPartnerAction"),
      (Ae.internalSpec = {
        status: [1, e.FLAGS.REQUIRED | e.TYPES.ENUM, w],
        country: [2, e.FLAGS.REQUIRED | e.TYPES.STRING],
        gatewayName: [3, e.TYPES.STRING],
        credentialId: [4, e.TYPES.STRING],
      }),
      (Fe.name = "SyncActionValue$FavoritesAction"),
      (Fe.internalSpec = {
        favorites: [1, e.FLAGS.REPEATED | e.TYPES.MESSAGE, Oe],
      }),
      (Oe.name = "SyncActionValue$FavoritesAction$Favorite"),
      (Oe.internalSpec = { id: [1, e.TYPES.STRING] }),
      (Be.name = "SyncActionValue$NoteEditAction"),
      (Be.internalSpec = {
        type: [1, e.TYPES.ENUM, A],
        chatJid: [2, e.TYPES.STRING],
        createdAt: [3, e.TYPES.INT64],
        deleted: [4, e.TYPES.BOOL],
        unstructuredContent: [5, e.TYPES.STRING],
      }),
      (We.name =
        "SyncActionValue$PrivacySettingChannelsPersonalisedRecommendationAction"),
      (We.internalSpec = { isUserOptedOut: [1, e.TYPES.BOOL] }),
      (qe.name = "SyncActionValue$PrivacySettingDisableLinkPreviewsAction"),
      (qe.internalSpec = { isPreviewsDisabled: [1, e.TYPES.BOOL] }),
      (Ue.name = "SyncActionValue$WamoUserIdentifierAction"),
      (Ue.internalSpec = { identifier: [1, e.TYPES.STRING] }),
      (Ve.name = "SyncActionValue$BubbleLockMessageAction"),
      (Ve.internalSpec = { locked: [1, e.TYPES.BOOL] }),
      (He.name = "SyncActionValue$LockChatAction"),
      (He.internalSpec = { locked: [1, e.TYPES.BOOL] }),
      (Ge.name = "SyncActionValue$CustomPaymentMethodsAction"),
      (Ge.internalSpec = {
        customPaymentMethods: [1, e.FLAGS.REPEATED | e.TYPES.MESSAGE, ze],
      }),
      (ze.name = "SyncActionValue$CustomPaymentMethod"),
      (ze.internalSpec = {
        credentialId: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        country: [2, e.FLAGS.REQUIRED | e.TYPES.STRING],
        type: [3, e.FLAGS.REQUIRED | e.TYPES.STRING],
        metadata: [4, e.FLAGS.REPEATED | e.TYPES.MESSAGE, je],
      }),
      (je.name = "SyncActionValue$CustomPaymentMethodMetadata"),
      (je.internalSpec = {
        key: [1, e.FLAGS.REQUIRED | e.TYPES.STRING],
        value: [2, e.FLAGS.REQUIRED | e.TYPES.STRING],
      }),
      (Ke.name = "SyncActionValue$PaymentInfoAction"),
      (Ke.internalSpec = { cpi: [1, e.TYPES.STRING] }),
      (Qe.name = "SyncActionValue$LabelReorderingAction"),
      (Qe.internalSpec = {
        sortedLabelIds: [1, e.FLAGS.REPEATED | e.TYPES.INT32],
      }),
      (Xe.name = "SyncActionValue$DeleteIndividualCallLogAction"),
      (Xe.internalSpec = {
        peerJid: [1, e.TYPES.STRING],
        isIncoming: [2, e.TYPES.BOOL],
      }),
      (Ye.name = "SyncActionValue$BotWelcomeRequestAction"),
      (Ye.internalSpec = { isSent: [1, e.TYPES.BOOL] }),
      (Je.name = "SyncActionValue$NewsletterSavedInterestsAction"),
      (Je.internalSpec = { newsletterSavedInterests: [1, e.TYPES.STRING] }),
      (Ze.name = "SyncActionValue$MusicUserIdAction"),
      (Ze.internalSpec = {
        musicUserId: [1, e.TYPES.STRING],
        musicUserIdMap: [2, e.TYPES.MAP, [e.TYPES.STRING, e.TYPES.STRING]],
      }),
      (et.name = "SyncActionValue$StatusPrivacyAction"),
      (et.internalSpec = {
        mode: [1, e.TYPES.ENUM, F],
        userJid: [2, e.FLAGS.REPEATED | e.TYPES.STRING],
        shareToFb: [3, e.TYPES.BOOL],
        shareToIg: [4, e.TYPES.BOOL],
        customLists: [5, e.FLAGS.REPEATED | e.TYPES.MESSAGE, tt],
        modes: [6, e.FLAGS.REPEATED | e.TYPES.ENUM, F],
      }),
      (tt.name = "SyncActionValue$StatusPrivacyAction$CustomList"),
      (tt.internalSpec = {
        listId: [1, e.TYPES.STRING],
        name: [2, e.TYPES.STRING],
        emoji: [3, e.TYPES.STRING],
        isSelected: [4, e.TYPES.BOOL],
        userJid: [5, e.FLAGS.REPEATED | e.TYPES.STRING],
      }),
      (nt.name = "SyncActionValue$UGCBot"),
      (nt.internalSpec = { definition: [1, e.TYPES.BYTES] }),
      (rt.name = "SyncActionValue$CallLogAction"),
      (rt.internalSpec = { callLogRecord: [1, e.TYPES.MESSAGE, j] }),
      (ot.name = "SyncActionValue$PrivacySettingRelayAllCalls"),
      (ot.internalSpec = { isEnabled: [1, e.TYPES.BOOL] }),
      (at.name = "SyncActionValue$DetectedOutcomesStatusAction"),
      (at.internalSpec = { isEnabled: [1, e.TYPES.BOOL] }),
      (it.name = "SyncActionValue$ExternalWebBetaAction"),
      (it.internalSpec = { isOptIn: [1, e.TYPES.BOOL] }),
      (lt.name = "SyncActionValue$MarketingMessageBroadcastAction"),
      (lt.internalSpec = { repliedCount: [1, e.TYPES.INT32] }),
      (st.name = "SyncActionValue$MarketingMessageAction"),
      (st.internalSpec = {
        name: [1, e.TYPES.STRING],
        message: [2, e.TYPES.STRING],
        type: [3, e.TYPES.ENUM, O],
        createdAt: [4, e.TYPES.INT64],
        lastSentAt: [5, e.TYPES.INT64],
        isDeleted: [6, e.TYPES.BOOL],
        mediaId: [7, e.TYPES.STRING],
      }),
      (ut.name = "SyncActionValue$UsernameChatStartModeAction"),
      (ut.internalSpec = { chatStartMode: [1, e.TYPES.ENUM, B] }),
      (ct.name = "SyncActionValue$PnForLidChatAction"),
      (ct.internalSpec = { pnJid: [1, e.TYPES.STRING] }),
      (dt.name = "SyncActionValue$ChatAssignmentOpenedStatusAction"),
      (dt.internalSpec = { chatOpened: [1, e.TYPES.BOOL] }),
      (mt.name = "SyncActionValue$ChatAssignmentAction"),
      (mt.internalSpec = { deviceAgentId: [1, e.TYPES.STRING] }),
      (pt.name = "SyncActionValue$StickerAction"),
      (pt.internalSpec = {
        url: [1, e.TYPES.STRING],
        fileEncSha256: [2, e.TYPES.BYTES],
        mediaKey: [3, e.TYPES.BYTES],
        mimetype: [4, e.TYPES.STRING],
        height: [5, e.TYPES.UINT32],
        width: [6, e.TYPES.UINT32],
        directPath: [7, e.TYPES.STRING],
        fileLength: [8, e.TYPES.UINT64],
        isFavorite: [9, e.TYPES.BOOL],
        deviceIdHint: [10, e.TYPES.UINT32],
        isLottie: [11, e.TYPES.BOOL],
        imageHash: [12, e.TYPES.STRING],
        isAvatarSticker: [13, e.TYPES.BOOL],
        audio: [14, e.TYPES.MESSAGE, z],
      }),
      (_t.name = "SyncActionValue$RemoveRecentStickerAction"),
      (_t.internalSpec = { lastStickerSentTs: [1, e.TYPES.INT64] }),
      (ft.name = "SyncActionValue$PrimaryVersionAction"),
      (ft.internalSpec = { version: [1, e.TYPES.STRING] }),
      (gt.name = "SyncActionValue$NuxAction"),
      (gt.internalSpec = { acknowledged: [1, e.TYPES.BOOL] }),
      (ht.name = "SyncActionValue$TimeFormatAction"),
      (ht.internalSpec = { isTwentyFourHourFormatEnabled: [1, e.TYPES.BOOL] }),
      (yt.name = "SyncActionValue$UserStatusMuteAction"),
      (yt.internalSpec = { muted: [1, e.TYPES.BOOL] }),
      (Ct.name = "SyncActionValue$SubscriptionAction"),
      (Ct.internalSpec = {
        isDeactivated: [1, e.TYPES.BOOL],
        isAutoRenewing: [2, e.TYPES.BOOL],
        expirationDate: [3, e.TYPES.INT64],
      }),
      (bt.name = "SyncActionValue$AgentAction"),
      (bt.internalSpec = {
        name: [1, e.TYPES.STRING],
        deviceId: [2, e.TYPES.INT32],
        isDeleted: [3, e.TYPES.BOOL],
      }),
      (vt.name = "SyncActionValue$AndroidUnsupportedActions"),
      (vt.internalSpec = { allowed: [1, e.TYPES.BOOL] }),
      (St.name = "SyncActionValue$PrimaryFeature"),
      (St.internalSpec = { flags: [1, e.FLAGS.REPEATED | e.TYPES.STRING] }),
      (Rt.name = "SyncActionValue$KeyExpiration"),
      (Rt.internalSpec = { expiredKeyEpoch: [1, e.TYPES.INT32] }),
      (Lt.name = "SyncActionValue$SyncActionMessage"),
      (Lt.internalSpec = {
        key: [
          1,
          e.TYPES.MESSAGE,
          o("WAWebProtobufsProtocol.pb").MessageKeySpec,
        ],
        timestamp: [2, e.TYPES.INT64],
      }),
      (Et.name = "SyncActionValue$SyncActionMessageRange"),
      (Et.internalSpec = {
        lastMessageTimestamp: [1, e.TYPES.INT64],
        lastSystemMessageTimestamp: [2, e.TYPES.INT64],
        messages: [3, e.FLAGS.REPEATED | e.TYPES.MESSAGE, Lt],
      }),
      (kt.name = "SyncActionValue$UnarchiveChatsSetting"),
      (kt.internalSpec = {
        unarchiveChats: [1, e.TYPES.BOOL],
        unarchiveChannels: [2, e.TYPES.BOOL],
      }),
      (It.name = "SyncActionValue$DeleteChatAction"),
      (It.internalSpec = { messageRange: [1, e.TYPES.MESSAGE, Et] }),
      (Tt.name = "SyncActionValue$ClearChatAction"),
      (Tt.internalSpec = { messageRange: [1, e.TYPES.MESSAGE, Et] }),
      (Dt.name = "SyncActionValue$MarkChatAsReadAction"),
      (Dt.internalSpec = {
        read: [1, e.TYPES.BOOL],
        messageRange: [2, e.TYPES.MESSAGE, Et],
      }),
      (xt.name = "SyncActionValue$DeleteMessageForMeAction"),
      (xt.internalSpec = {
        deleteMedia: [1, e.TYPES.BOOL],
        messageTimestamp: [2, e.TYPES.INT64],
      }),
      ($t.name = "SyncActionValue$ArchiveChatAction"),
      ($t.internalSpec = {
        archived: [1, e.TYPES.BOOL],
        messageRange: [2, e.TYPES.MESSAGE, Et],
      }),
      (Pt.name = "SyncActionValue$RecentEmojiWeightsAction"),
      (Pt.internalSpec = {
        weights: [1, e.FLAGS.REPEATED | e.TYPES.MESSAGE, G],
      }),
      (Nt.name = "SyncActionValue$LabelEditAction"),
      (Nt.internalSpec = {
        name: [1, e.TYPES.STRING],
        color: [2, e.TYPES.INT32],
        predefinedId: [3, e.TYPES.INT32],
        deleted: [4, e.TYPES.BOOL],
        orderIndex: [5, e.TYPES.INT32],
        isActive: [6, e.TYPES.BOOL],
        type: [7, e.TYPES.ENUM, W],
        isImmutable: [8, e.TYPES.BOOL],
        muteEndTimeMs: [9, e.TYPES.INT64],
      }),
      (Mt.name = "SyncActionValue$LabelSublistAction"),
      (Mt.internalSpec = { subListId: [1, e.TYPES.INT32] }),
      (wt.name = "SyncActionValue$LabelAssociationAction"),
      (wt.internalSpec = {
        labeled: [1, e.TYPES.BOOL],
        modelMetaData: [2, e.TYPES.STRING],
      }),
      (At.name = "SyncActionValue$QuickReplyAction"),
      (At.internalSpec = {
        shortcut: [1, e.TYPES.STRING],
        message: [2, e.TYPES.STRING],
        keywords: [3, e.FLAGS.REPEATED | e.TYPES.STRING],
        count: [4, e.TYPES.INT32],
        deleted: [5, e.TYPES.BOOL],
        associatedLabelIds: [6, e.FLAGS.REPEATED | e.TYPES.STRING],
      }),
      (Ft.name = "SyncActionValue$LocaleSetting"),
      (Ft.internalSpec = { locale: [1, e.TYPES.STRING] }),
      (Ot.name = "SyncActionValue$PushNameSetting"),
      (Ot.internalSpec = { name: [1, e.TYPES.STRING] }),
      (Bt.name = "SyncActionValue$PinAction"),
      (Bt.internalSpec = { pinned: [1, e.TYPES.BOOL] }),
      (Wt.name = "SyncActionValue$MuteAction"),
      (Wt.internalSpec = {
        muted: [1, e.TYPES.BOOL],
        muteEndTimestamp: [2, e.TYPES.INT64],
        autoMuted: [3, e.TYPES.BOOL],
        muteEveryoneMentionEndTimestamp: [4, e.TYPES.INT64],
      }),
      (qt.name = "SyncActionValue$LabelScheduleAction"),
      (qt.internalSpec = {
        notificationScheduleEnabled: [1, e.TYPES.BOOL],
        windows: [2, e.FLAGS.REPEATED | e.TYPES.MESSAGE, Ut],
        muteOutside: [3, e.TYPES.BOOL],
        hideOutside: [4, e.TYPES.BOOL],
        unmutedUntilMs: [5, e.TYPES.INT64],
        unhiddenUntilMs: [6, e.TYPES.INT64],
      }),
      (Ut.name = "SyncActionValue$LabelScheduleAction$ScheduleWindow"),
      (Ut.internalSpec = {
        days: [1, e.TYPES.INT32],
        startMinutes: [2, e.TYPES.INT32],
        endMinutes: [3, e.TYPES.INT32],
      }),
      (Vt.name = "SyncActionValue$SharedDeviceSecretAction"),
      (Vt.internalSpec = {
        secret: [1, e.TYPES.BYTES],
        ttlMs: [2, e.TYPES.INT64],
      }),
      (Ht.name = "SyncActionValue$SharedDeviceAllowlistAction"),
      (Ht.internalSpec = { allowed: [1, e.TYPES.BOOL] }),
      (Gt.name = "SyncActionValue$ContactAction"),
      (Gt.internalSpec = {
        fullName: [1, e.TYPES.STRING],
        firstName: [2, e.TYPES.STRING],
        lidJid: [3, e.TYPES.STRING],
        saveOnPrimaryAddressbook: [4, e.TYPES.BOOL],
        pnJid: [5, e.TYPES.STRING],
        username: [6, e.TYPES.STRING],
        birthday: [7, e.TYPES.STRING],
        nonE2EeType: [8, e.TYPES.INT32],
      }),
      (zt.name = "SyncActionValue$StarAction"),
      (zt.internalSpec = { starred: [1, e.TYPES.BOOL] }),
      (jt.name = "SyncActionData"),
      (jt.internalSpec = {
        index: [1, e.TYPES.BYTES],
        value: [2, e.TYPES.MESSAGE, X],
        padding: [3, e.TYPES.BYTES],
        version: [4, e.TYPES.INT32],
      }),
      (Kt.name = "PatchDebugData"),
      (Kt.internalSpec = {
        currentLthash: [1, e.TYPES.BYTES],
        newLthash: [2, e.TYPES.BYTES],
        patchVersion: [3, e.TYPES.BYTES],
        collectionName: [4, e.TYPES.BYTES],
        firstFourBytesFromAHashOfSnapshotMacKey: [5, e.TYPES.BYTES],
        newLthashSubtract: [6, e.TYPES.BYTES],
        numberAdd: [7, e.TYPES.INT32],
        numberRemove: [8, e.TYPES.INT32],
        numberOverride: [9, e.TYPES.INT32],
        senderPlatform: [10, e.TYPES.ENUM, q],
        isSenderPrimary: [11, e.TYPES.BOOL],
      }),
      (l.CollectionName = u),
      (l.MutationProps = c),
      (l.CallLogRecord$CallType = d),
      (l.CallLogRecord$SilenceReason = m),
      (l.CallLogRecord$CallResult = p),
      (l.SyncActionValue$CommunityNestingStateAction$NestingState = _),
      (l.SyncActionValue$ChannelsFolderChatPreferenceAction$ChannelsFolderChatPreference =
        f),
      (l.SyncActionValue$BusinessFolderChatPreferenceAction$BusinessFolderChatPreference =
        g),
      (l.SyncActionValue$GroupHistoryToggleAction$GroupHistoryToggleMode = h),
      (l.SyncActionValue$WASARootSecretAction$RootSecretEntry$Status = y),
      (l.SyncActionValue$SettingsSyncAction$MediaAutoDownloadQualitySetting =
        C),
      (l.SyncActionValue$SettingsSyncAction$MediaQualitySetting = b),
      (l.SyncActionValue$SettingsSyncAction$DisplayMode = v),
      (l.SyncActionValue$SettingsSyncAction$SettingKey = S),
      (l.SyncActionValue$SettingsSyncAction$SettingPlatform = R),
      (l.SyncActionValue$InteractiveMessageAction$InteractiveMessageActionMode =
        L),
      (l.SyncActionValue$PrivateProcessingSettingAction$PrivateProcessingStatus =
        E),
      (l.SyncActionValue$AvatarUpdatedAction$AvatarEventType = k),
      (l.SyncActionValue$BizAISettingsNudgeAction$BizAISettingsCategory = I),
      (l.SyncActionValue$MaibaAIFeaturesControlAction$MaibaAIReplyMode = T),
      (l.SyncActionValue$MaibaAIFeaturesControlAction$MaibaAIFeatureStatus = D),
      (l.SyncActionValue$BusinessBroadcastCampaignBBProStatus = x),
      (l.SyncActionValue$BusinessBroadcastCampaignStatus = $),
      (l.SyncActionValue$PaymentTosAction$PaymentNotice = P),
      (l.SyncActionValue$NotificationActivitySettingAction$NotificationActivitySetting =
        N),
      (l.SyncActionValue$WaffleAccountLinkStateAction$AccountLinkState = M),
      (l.SyncActionValue$MerchantPaymentPartnerAction$Status = w),
      (l.SyncActionValue$NoteEditAction$NoteType = A),
      (l.SyncActionValue$StatusPrivacyAction$StatusDistributionMode = F),
      (l.SyncActionValue$MarketingMessageAction$MarketingMessagePrototypeType =
        O),
      (l.SyncActionValue$UsernameChatStartModeAction$ChatStartMode = B),
      (l.SyncActionValue$LabelEditAction$ListType = W),
      (l.PatchDebugData$Platform = q),
      (l.MutationProps$MutationName = U),
      (l.getMutationProps$CollectionName = V),
      (l.CollectionName$CollectionNameStr = H),
      (l.RecentEmojiWeightSpec = G),
      (l.StickerAudioSpec = z),
      (l.CallLogRecordSpec = j),
      (l.CallLogRecord$ParticipantInfoSpec = K),
      (l.CallLogRecord$GuestInfoSpec = Q),
      (l.SyncActionValueSpec = X),
      (l.SyncActionValue$CommunityNestingStateActionSpec = Y),
      (l.SyncActionValue$BBProPendingCustomerBaseActionSpec = J),
      (l.SyncActionValue$ChannelsFolderChatPreferenceActionSpec = Z),
      (l.SyncActionValue$TeeClusterAssignmentActionSpec = ee),
      (l.SyncActionValue$BusinessFolderChatPreferenceActionSpec = te),
      (l.SyncActionValue$GroupHistoryToggleActionSpec = ne),
      (l.SyncActionValue$BusinessFolderActivationActionSpec = re),
      (l.SyncActionValue$CtwaMessageReceivedActionSpec = oe),
      (l.SyncActionValue$HatchCVMSecretActionSpec = ae),
      (l.SyncActionValue$WASARootSecretActionSpec = ie),
      (l.SyncActionValue$WASARootSecretAction$RootSecretEntrySpec = le),
      (l.SyncActionValue$CoexV2VersionActionSpec = se),
      (l.SyncActionValue$SubscriptionsSyncV2ActionSpec = ue),
      (l.SyncActionValue$SubscriptionsSyncV2Action$PaidFeatureSpec = ce),
      (l.SyncActionValue$SubscriptionsSyncV2Action$SubscriptionInfoSpec = de),
      (l.SyncActionValue$ContactManagerMetadataActionSpec = me),
      (l.SyncActionValue$CustomerDataActionSpec = pe),
      (l.SyncActionValue$BusinessBroadcastInsightsActionSpec = _e),
      (l.SyncActionValue$SettingsSyncActionSpec = fe),
      (l.SyncActionValue$AutoOrganizeBusinessChatSettingSpec = ge),
      (l.SyncActionValue$NctSaltSyncActionSpec = he),
      (l.SyncActionValue$InteractiveMessageActionSpec = ye),
      (l.SyncActionValue$ThreadPinActionSpec = Ce),
      (l.SyncActionValue$AiThreadRenameActionSpec = be),
      (l.SyncActionValue$PrivateProcessingSettingActionSpec = ve),
      (l.SyncActionValue$AvatarUpdatedActionSpec = Se),
      (l.SyncActionValue$StatusPostOptInNotificationPreferencesActionSpec = Re),
      (l.SyncActionValue$BizAISettingsNudgeActionSpec = Le),
      (l.SyncActionValue$MaibaAIFeaturesControlActionSpec = Ee),
      (l.SyncActionValue$BroadcastListParticipantSpec = ke),
      (l.SyncActionValue$BusinessBroadcastCampaignActionSpec = Ie),
      (l.SyncActionValue$BusinessBroadcastListActionSpec = Te),
      (l.SyncActionValue$BusinessBroadcastAssociationActionSpec = De),
      (l.SyncActionValue$PaymentTosActionSpec = xe),
      (l.SyncActionValue$CtwaPerCustomerDataSharingActionSpec = $e),
      (l.SyncActionValue$OutContactActionSpec = Pe),
      (l.SyncActionValue$LidContactActionSpec = Ne),
      (l.SyncActionValue$NotificationActivitySettingActionSpec = Me),
      (l.SyncActionValue$WaffleAccountLinkStateActionSpec = we),
      (l.SyncActionValue$MerchantPaymentPartnerActionSpec = Ae),
      (l.SyncActionValue$FavoritesActionSpec = Fe),
      (l.SyncActionValue$FavoritesAction$FavoriteSpec = Oe),
      (l.SyncActionValue$NoteEditActionSpec = Be),
      (l.SyncActionValue$PrivacySettingChannelsPersonalisedRecommendationActionSpec =
        We),
      (l.SyncActionValue$PrivacySettingDisableLinkPreviewsActionSpec = qe),
      (l.SyncActionValue$WamoUserIdentifierActionSpec = Ue),
      (l.SyncActionValue$BubbleLockMessageActionSpec = Ve),
      (l.SyncActionValue$LockChatActionSpec = He),
      (l.SyncActionValue$CustomPaymentMethodsActionSpec = Ge),
      (l.SyncActionValue$CustomPaymentMethodSpec = ze),
      (l.SyncActionValue$CustomPaymentMethodMetadataSpec = je),
      (l.SyncActionValue$PaymentInfoActionSpec = Ke),
      (l.SyncActionValue$LabelReorderingActionSpec = Qe),
      (l.SyncActionValue$DeleteIndividualCallLogActionSpec = Xe),
      (l.SyncActionValue$BotWelcomeRequestActionSpec = Ye),
      (l.SyncActionValue$NewsletterSavedInterestsActionSpec = Je),
      (l.SyncActionValue$MusicUserIdActionSpec = Ze),
      (l.SyncActionValue$StatusPrivacyActionSpec = et),
      (l.SyncActionValue$StatusPrivacyAction$CustomListSpec = tt),
      (l.SyncActionValue$UGCBotSpec = nt),
      (l.SyncActionValue$CallLogActionSpec = rt),
      (l.SyncActionValue$PrivacySettingRelayAllCallsSpec = ot),
      (l.SyncActionValue$DetectedOutcomesStatusActionSpec = at),
      (l.SyncActionValue$ExternalWebBetaActionSpec = it),
      (l.SyncActionValue$MarketingMessageBroadcastActionSpec = lt),
      (l.SyncActionValue$MarketingMessageActionSpec = st),
      (l.SyncActionValue$UsernameChatStartModeActionSpec = ut),
      (l.SyncActionValue$PnForLidChatActionSpec = ct),
      (l.SyncActionValue$ChatAssignmentOpenedStatusActionSpec = dt),
      (l.SyncActionValue$ChatAssignmentActionSpec = mt),
      (l.SyncActionValue$StickerActionSpec = pt),
      (l.SyncActionValue$RemoveRecentStickerActionSpec = _t),
      (l.SyncActionValue$PrimaryVersionActionSpec = ft),
      (l.SyncActionValue$NuxActionSpec = gt),
      (l.SyncActionValue$TimeFormatActionSpec = ht),
      (l.SyncActionValue$UserStatusMuteActionSpec = yt),
      (l.SyncActionValue$SubscriptionActionSpec = Ct),
      (l.SyncActionValue$AgentActionSpec = bt),
      (l.SyncActionValue$AndroidUnsupportedActionsSpec = vt),
      (l.SyncActionValue$PrimaryFeatureSpec = St),
      (l.SyncActionValue$KeyExpirationSpec = Rt),
      (l.SyncActionValue$SyncActionMessageSpec = Lt),
      (l.SyncActionValue$SyncActionMessageRangeSpec = Et),
      (l.SyncActionValue$UnarchiveChatsSettingSpec = kt),
      (l.SyncActionValue$DeleteChatActionSpec = It),
      (l.SyncActionValue$ClearChatActionSpec = Tt),
      (l.SyncActionValue$MarkChatAsReadActionSpec = Dt),
      (l.SyncActionValue$DeleteMessageForMeActionSpec = xt),
      (l.SyncActionValue$ArchiveChatActionSpec = $t),
      (l.SyncActionValue$RecentEmojiWeightsActionSpec = Pt),
      (l.SyncActionValue$LabelEditActionSpec = Nt),
      (l.SyncActionValue$LabelSublistActionSpec = Mt),
      (l.SyncActionValue$LabelAssociationActionSpec = wt),
      (l.SyncActionValue$QuickReplyActionSpec = At),
      (l.SyncActionValue$LocaleSettingSpec = Ft),
      (l.SyncActionValue$PushNameSettingSpec = Ot),
      (l.SyncActionValue$PinActionSpec = Bt),
      (l.SyncActionValue$MuteActionSpec = Wt),
      (l.SyncActionValue$LabelScheduleActionSpec = qt),
      (l.SyncActionValue$LabelScheduleAction$ScheduleWindowSpec = Ut),
      (l.SyncActionValue$SharedDeviceSecretActionSpec = Vt),
      (l.SyncActionValue$SharedDeviceAllowlistActionSpec = Ht),
      (l.SyncActionValue$ContactActionSpec = Gt),
      (l.SyncActionValue$StarActionSpec = zt),
      (l.SyncActionDataSpec = jt),
      (l.PatchDebugDataSpec = Kt));
  },
  98,
);
