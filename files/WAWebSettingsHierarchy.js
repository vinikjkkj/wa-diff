__d(
  "WAWebSettingsHierarchy",
  [
    "WAWebABProps",
    "WAWebBizAiAgentStatusUtils",
    "WAWebBizToolsGatingUtils",
    "WAWebBotBaseGating",
    "WAWebCallingSettingsGating",
    "WAWebChatAssignmentGatingUtils",
    "WAWebChatThemeGatingUtils",
    "WAWebChatlistAppearanceSettingsGating",
    "WAWebClosedTabCallPushGating",
    "WAWebCommonCTWADataSharing",
    "WAWebLabGating",
    "WAWebLabStrings",
    "WAWebListsGatingUtils",
    "WAWebMediaGatingUtils",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNotificationPermission",
    "WAWebPaymentsGatingUtils",
    "WAWebSettingGatingUtils",
    "WAWebSettings",
    "WAWebSettingsConst",
    "WAWebSettingsFBT",
    "WAWebVoipGatingUtils",
    "WAWebWamEnumSettingsItemType",
    "WAWebWorkFeature",
    "cr:1131",
    "cr:17208",
    "cr:687",
    "cr:7288",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = (e = n("cr:7288")) != null ? e : {},
      m = d.ShowNotificationBannerSettingsItem,
      p = (s = n("cr:1131")) != null ? s : {},
      _ = p.GeneralSettingsItem,
      f = p.SystemTraySettingsItem,
      g = (u = n("cr:17208")) != null ? u : {},
      h = g.AudioOutputSettingsItem,
      y = g.DeviceSettingsParentItem,
      C = g.MicrophoneSettingsItem,
      b = g.VsrSettingsItem,
      v = g.WebcamSettingsItem,
      S = (c = n("cr:687")) != null ? c : {},
      R = S.TaskbarNotificationSettingsItem,
      L = ["theme", "wallpaper", "chat_theme"],
      E = [
        "wallpaper",
        "chat_theme",
        "theme",
        "chatlist-density",
        "chatlist-show-parent-name",
      ];
    function k(e) {
      e === void 0 && (e = !1);
      var t = o("WAWebSettingGatingUtils").isAppearanceSettingsEnabled();
      return [
        {
          business_tools: [
            "business_tools_business_profile",
            "business_tools_business_ai",
            "business_tools_catalog",
            "business_tools_orders",
            "business_tools_advertise",
            "business_tools_quick_replies",
            "business_tools_labels",
            "business_tools_help_center",
          ],
        },
        { win_general_settings: ["system_tray_setting"] },
        "profile",
        { account: ["security", "request_account_info", "delete_account"] },
        {
          privacy: [
            "wcs_last_seen",
            "wcs_profile_photo",
            "wcs_about_status",
            "wcs_read_receipts",
            "default_message_timer",
            "privacy_groups",
            "privacy_blocked",
            "screen_lock",
            "protect_ip_in_calls",
            { calls: ["call-silencing", "license"] },
          ],
        },
        "lists",
        "agents",
        {
          chats: [].concat(t ? [] : L, [
            "media_upload_quality",
            "media_auto_download_quality",
            "media_auto_download",
            "spellcheck",
            "emoji",
            "enter",
          ]),
        },
      ].concat(
        t ? [{ appearance: E }] : [],
        [
          {
            calling_settings: [
              "calling_settings_audio",
              "calling_settings_video",
              "calling_settings_notifications",
            ],
          },
          {
            device_settings: [
              "microphone_setting",
              "webcam_setting",
              "audio_output_setting",
              "vsr_setting",
            ],
          },
          {
            notifications: [
              "show_notification_banner",
              "taskbar_notification_settings",
              "message_notifications",
              "show_previews",
              "show_reaction_notifications",
              "sounds",
              "show-calls-notification",
              "offline-call-notifications",
              "option-play-call-ringtone",
            ],
          },
          "payments",
          "data_sharing",
          { desktop_settings: ["start_on_login"] },
          "language",
          "keyboard_shortcuts",
          "web_lab",
          {
            help: [
              "help_center",
              "contact_us",
              "send_feedback",
              "newsletter_reports",
              "terms",
            ],
          },
        ],
        e === !1 ? ["bugnub", "download_logs"] : [],
        ["logout"],
        e === !0 ? ["divider"] : [],
        e === !0 ? ["bugnub", "download_logs"] : [],
        [
          {
            developer: [
              "developer_abprops",
              "developer_group_abprops",
              "developer_infra_settings",
              "developer_www_settings",
              "developer_labyrinth_debug",
            ],
          },
        ],
      );
    }
    var I = {
        step: o("WAWebSettingsConst").SettingsSteps.RequestAccountInfoSettings,
        id: "request_account_info",
        isAvailable: !0,
        searchCriteria: String(
          o("WAWebSettingsFBT").requestAccountInfoTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").requestAccountInfoTitle,
        testid: "li-request-account-info",
        wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
          .REQUEST_ACCOUNT_INFO,
      },
      T = {
        step: o("WAWebSettingsConst").SettingsSteps.Security,
        id: "security",
        isAvailable: !0,
        searchCriteria: String(o("WAWebSettingsFBT").securityTitle()),
        title: o("WAWebSettingsFBT").securityTitle,
        testid: "li-security",
        wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE.SECURITY,
      },
      D = {
        step: o("WAWebSettingsConst").SettingsSteps.DeleteAccount,
        id: "delete_account",
        isAvailable: o("WAWebSettings").isDeleteAccountAvailable,
        searchCriteria: String(
          o("WAWebSettingsFBT").deleteAccountTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").deleteAccountTitle,
      },
      x = {
        step: o("WAWebSettingsConst").SettingsSteps.Wallpaper,
        id: "wallpaper",
        isAvailable: function () {
          return !o("WAWebChatThemeGatingUtils").isChatThemesEnabled();
        },
        searchCriteria: String(
          o("WAWebSettingsFBT").wallpaperTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").wallpaperTitle,
        testid: "li-wallpaper",
        wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
          .CHAT_WALLPAPER,
      },
      $ = {
        step: o("WAWebSettingsConst").SettingsSteps.ChatTheme,
        id: "chat_theme",
        isAvailable: function () {
          return o("WAWebChatThemeGatingUtils").isChatThemesEnabled();
        },
        searchCriteria: String(
          o("WAWebSettingsFBT").chatThemeTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").chatThemeTitle,
        testid: "li-chat-theme",
      },
      P = {
        step: o("WAWebSettingsConst").SettingsSteps.Theme,
        id: "theme",
        isAvailable: !0,
        searchCriteria: [
          String(o("WAWebSettingsFBT").themeTitle()),
          String(o("WAWebSettingsFBT").themeLightLabel()),
          String(o("WAWebSettingsFBT").themeDarkLabel()),
        ]
          .join(" ")
          .toLowerCase(),
        title: o("WAWebSettingsFBT").themeTitle,
        testid: "li-theme",
        wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE.THEME,
      },
      N = {
        step: o("WAWebSettingsConst").SettingsSteps.MediaAutoDownload,
        id: "media_auto_download",
        isAvailable: !0,
        searchCriteria: String(
          o("WAWebSettingsFBT").mediaAutoDownloadTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").mediaAutoDownloadTitle,
        testid: "li-media-auto-download",
        wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
          .MEDIA_AUTO_DOWNLOAD,
      },
      M = {
        step: o("WAWebSettingsConst").SettingsSteps.MediaUploadQuality,
        id: "media_upload_quality",
        isAvailable: !0,
        searchCriteria: String(
          o("WAWebSettingsFBT").mediaUploadQualityTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").mediaUploadQualityTitle,
        testid: "li-media-upload-quality",
      },
      w = {
        step: o("WAWebSettingsConst").SettingsSteps.MediaAutoDownloadQuality,
        id: "media_auto_download_quality",
        isAvailable: o("WAWebMediaGatingUtils")
          .isHdImageDualUploadConsumptionEnabled,
        searchCriteria: [
          String(o("WAWebSettingsFBT").mediaAutoDownloadQualityTitle()),
          String(o("WAWebSettingsFBT").mediaAutoDownloadQualityStandardLabel()),
          String(o("WAWebSettingsFBT").mediaAutoDownloadQualityHdLabel()),
        ]
          .join(" ")
          .toLowerCase(),
        title: o("WAWebSettingsFBT").mediaAutoDownloadQualityTitle,
        testid: "li-media-auto-download-quality",
      },
      A = {
        step: o("WAWebSettingsConst").SettingsSteps.CallingSettings,
        id: "calling_settings",
        isAvailable: function () {
          return o("WAWebCallingSettingsGating").isCallingSettingsEnabled();
        },
        searchCriteria: [
          String(o("WAWebSettingsFBT").callingSettingsTitle()),
          String(o("WAWebSettingsFBT").callingSettingsSecondaryTitle()),
        ]
          .join(" ")
          .toLowerCase(),
        secondaryTitle: o("WAWebSettingsFBT").callingSettingsSecondaryTitle,
        title: o("WAWebSettingsFBT").callingSettingsTitle,
        testid: "li-calling-settings",
      },
      F = {
        step: o("WAWebSettingsConst").SettingsSteps.CallingSettings,
        id: "calling_settings_audio",
        isAvailable: function () {
          return o("WAWebCallingSettingsGating").isCallingSettingsEnabled();
        },
        searchCriteria: [
          String(o("WAWebSettingsFBT").callingSettingsAudioTitle()),
          String(o("WAWebSettingsFBT").callingSettingsAudioSecondaryTitle()),
        ]
          .join(" ")
          .toLowerCase(),
        secondaryTitle:
          o("WAWebSettingsFBT").callingSettingsAudioSecondaryTitle,
        title: o("WAWebSettingsFBT").callingSettingsAudioTitle,
        testid: "li-calling-settings-audio",
      },
      O = {
        step: o("WAWebSettingsConst").SettingsSteps.CallingSettingsVideo,
        id: "calling_settings_video",
        isAvailable: function () {
          return o("WAWebCallingSettingsGating").isCallingSettingsEnabled();
        },
        searchCriteria: [
          String(o("WAWebSettingsFBT").callingSettingsVideoTitle()),
          String(o("WAWebSettingsFBT").callingSettingsVideoSecondaryTitle()),
        ]
          .join(" ")
          .toLowerCase(),
        secondaryTitle:
          o("WAWebSettingsFBT").callingSettingsVideoSecondaryTitle,
        title: o("WAWebSettingsFBT").callingSettingsVideoTitle,
        testid: "li-calling-settings-video",
      },
      B = {
        step: o("WAWebSettingsConst").SettingsSteps
          .CallingSettingsNotifications,
        id: "calling_settings_notifications",
        isAvailable: function () {
          return o("WAWebCallingSettingsGating").isCallingSettingsEnabled();
        },
        searchCriteria: String(
          o("WAWebSettingsFBT").callingSettingsNotificationsTitle(),
        ).toLowerCase(),
        title: o("WAWebSettingsFBT").callingSettingsNotificationsTitle,
        testid: "li-calling-settings-notifications",
      };
    function W(e) {
      var t;
      e === void 0 && (e = !1);
      var n = o("WAWebBizToolsGatingUtils").isBizToolsDrawerEnabled(),
        a = o("WAWebCallingSettingsGating").isCallingSettingsEnabled(),
        i = [
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools",
            isAvailable: n,
            searchCriteria: String(o("WAWebSettingsFBT").businessToolsTitle()),
            title: o("WAWebSettingsFBT").businessToolsTitle,
            secondaryTitle: o("WAWebSettingsFBT").businessToolsSecondaryTitle,
            testid: "li-biz-tools",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .BUSINESS_TOOLS,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_business_profile",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsBusinessProfileTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsBusinessProfileTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_business_ai",
            isAvailable:
              n &&
              o("WAWebChatAssignmentGatingUtils").isBizAIToolsSettingsEnabled(),
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsBusinessAITitle(),
            ),
            title: o("WAWebBizAiAgentStatusUtils").hasOnboardedAiAgent()
              ? o("WAWebSettingsFBT").businessToolsBusinessAIOnboardedTitle
              : o("WAWebSettingsFBT").businessToolsBusinessAITitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_catalog",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsCatalogTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsCatalogTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_orders",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsOrdersTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsOrdersTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_advertise",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsAdvertiseTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsAdvertiseTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_quick_replies",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsQuickRepliesTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsQuickRepliesTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_labels",
            isAvailable: n && !o("WAWebListsGatingUtils").isListsM2Enabled(),
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsListsTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsListsTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.BusinessTools,
            id: "business_tools_help_center",
            isAvailable: n,
            searchCriteria: String(
              o("WAWebSettingsFBT").businessToolsHelpCenterTitle(),
            ),
            title: o("WAWebSettingsFBT").businessToolsHelpCenterTitle,
          },
          m,
          R,
          {
            step: o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "notifications",
            isAvailable: !0,
            searchCriteria: String(o("WAWebSettingsFBT").notificationsTitle()),
            title: o("WAWebSettingsFBT").notificationsTitle,
            secondaryTitle: o("WAWebSettingsFBT").notificationsSecondaryTitle,
            testid: "li-notifications",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .NOTIFICATIONS,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.PaymentsHome,
            id: "payments",
            isAvailable: o("WAWebPaymentsGatingUtils")
              .consumerPaymentsHomeEnabled,
            searchCriteria: String(o("WAWebSettingsFBT").paymentsTitle()),
            title: o("WAWebSettingsFBT").paymentsTitle,
            secondaryTitle: o("WAWebSettingsFBT").paymentsSecondaryTitle,
            testid: "li-payments",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .PAYMENTS,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "message_notifications",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").messageNotificationsTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").messageNotificationsTitle()),
              String(o("WAWebSettingsFBT").messageNotificationsSubtitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "show_previews",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").showPreviewsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").showPreviewsTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "show_reaction_notifications",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").showReactionsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").showReactionsTitle(),
            ).toLowerCase(),
          },
          {
            step: a
              ? o("WAWebSettingsConst").SettingsSteps
                  .CallingSettingsNotifications
              : o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "show-calls-notification",
            isAvailable: function () {
              return o("WAWebVoipGatingUtils").isCallingEnabled();
            },
            title: o("WAWebSettingsFBT").showCallsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").showCallsTitle(),
            ).toLowerCase(),
          },
          {
            step: q(a),
            id: "offline-call-notifications",
            isAvailable: function () {
              return (
                o(
                  "WAWebNotificationPermission",
                ).getBrowserNotificationClass() != null &&
                o("WAWebClosedTabCallPushGating").isClosedTabCallPushAvailable()
              );
            },
            isVisibleInSearch: function () {
              return o(
                "WAWebNotificationPermission",
              ).isBrowserNotificationPermissionGranted();
            },
            title: o("WAWebSettingsFBT").offlineCallNotificationsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").offlineCallNotificationsTitle(),
            ).toLowerCase(),
          },
          {
            step: a
              ? o("WAWebSettingsConst").SettingsSteps
                  .CallingSettingsNotifications
              : o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "option-play-call-ringtone",
            isAvailable: function () {
              return o("WAWebVoipGatingUtils").isCallingEnabled();
            },
            title: o("WAWebSettingsFBT").playCallRingtoneTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").playCallRingtoneTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Notifications,
            id: "sounds",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").soundsTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").soundsTitle()),
              String(o("WAWebSettingsFBT").soundsSubtitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.PrivacySettings,
            id: "privacy",
            isAvailable: !0,
            searchCriteria: String(o("WAWebSettingsFBT").privacyTitle()),
            title: o("WAWebSettingsFBT").privacyTitle,
            secondaryTitle: o("WAWebSettingsFBT").privacySecondaryTitle,
            testid: "settings-drawer-item-privacy",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .PRIVACY,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps
              .PrivacyVisibilityEditLastSeen,
            id: "wcs_last_seen",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyLastSeenOnlineEnabledTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyLastSeenOnlineEnabledTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps
              .PrivacyVisibilityEditProfilePicture,
            id: "wcs_profile_photo",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyProfilePhotoTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyProfilePhotoTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps
              .PrivacyVisibilityEditAbout,
            id: "wcs_about_status",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyAboutTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyAboutTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.PrivacySettings,
            id: "wcs_read_receipts",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyReadReceiptsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyReadReceiptsTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.DefaultEphemerality,
            id: "default_message_timer",
            isAvailable: !o("WAWebWorkFeature").isWork(),
            title: o("WAWebSettingsFBT").privacyDDMTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").privacyDDMTitle()),
              String(o("WAWebSettingsFBT").privacyDMTitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps
              .PrivacyVisibilityEditGroupAdd,
            id: "privacy_groups",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyGroupsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyGroupsTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Blocked,
            id: "privacy_blocked",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyBlockedTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyBlockedTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.PrivacySettings,
            id: "protect_ip_in_calls",
            isAvailable: function () {
              return o("WAWebVoipGatingUtils").isCallingEnabled();
            },
            title: o("WAWebSettingsFBT").protectIpInCallsTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").protectIpInCallsTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.ScreenLock,
            id: "screen_lock",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").privacyScreenlockTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").privacyScreenlockTitle(),
            ).toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.DataSharing,
            id: "data_sharing",
            isAvailable: o(
              "WAWebCommonCTWADataSharing",
            ).shouldDisplayDataSharingSetting(),
            searchCriteria: String(
              o("WAWebSettingsFBT").dataSharingTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").dataSharingTitle,
            testid: "li-data-sharing",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .DATA_SHARING,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Lists,
            id: "lists",
            isAvailable: o("WAWebListsGatingUtils").isListsM2Enabled(),
            searchCriteria: [
              String(o("WAWebSettingsFBT").listsTitle()),
              String(o("WAWebSettingsFBT").listsSecondaryTitle()),
            ]
              .join(" ")
              .toLowerCase(),
            secondaryTitle: o("WAWebSettingsFBT").listsSecondaryTitle,
            title: o("WAWebSettingsFBT").listsTitle,
            testid: "li-lists",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE.LISTS,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Agents,
            id: "agents",
            isAvailable: function () {
              return (
                !o("WAWebWorkFeature").isWork() &&
                o("WAWebBotBaseGating").is3pAgentProductEnabled()
              );
            },
            searchCriteria: [
              String(o("WAWebSettingsFBT").agentsTitle()),
              String(o("WAWebSettingsFBT").agentsSecondaryTitle()),
            ]
              .join(" ")
              .toLowerCase(),
            secondaryTitle: o("WAWebSettingsFBT").agentsSecondaryTitle,
            title: o("WAWebSettingsFBT").agentsTitle,
            testid: "li-agents",
          },
          A,
          F,
          O,
          B,
          {
            step: o("WAWebSettingsConst").SettingsSteps.Language,
            id: "language",
            isAvailable: !1,
            searchCriteria: String(
              o("WAWebSettingsFBT").languageTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").languageTitle,
            testid: "li-language",
          },
          T,
          o("WAWebSettingGatingUtils").isAppearanceSettingsEnabled()
            ? babelHelpers.extends({}, P, {
                step: o("WAWebSettingsConst").SettingsSteps.Appearance,
                title: o("WAWebSettingsFBT").appThemeTitle,
                searchCriteria: (
                  String(o("WAWebSettingsFBT").appThemeTitle()) +
                  " " +
                  ((t = P.searchCriteria) != null ? t : "")
                ).toLowerCase(),
              })
            : P,
          x,
          $,
          {
            step: o("WAWebSettingsConst").SettingsSteps.Appearance,
            id: "chatlist-density",
            isAvailable: o("WAWebChatlistAppearanceSettingsGating")
              .isChatlistAppearanceSettingsEnabled,
            title: o("WAWebSettingsFBT").chatlistDensityTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").chatlistDensityTitle()),
              String(o("WAWebSettingsFBT").chatlistDensityDefaultLabel()),
              String(o("WAWebSettingsFBT").chatlistDensityCompactLabel()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Appearance,
            id: "chatlist-show-parent-name",
            isAvailable: o("WAWebChatlistAppearanceSettingsGating")
              .isChatlistAppearanceSettingsEnabled,
            title: o("WAWebSettingsFBT").chatlistShowParentNameTitle,
            searchCriteria: String(
              o("WAWebSettingsFBT").chatlistShowParentNameTitle(),
            ).toLowerCase(),
          },
          M,
          w,
          N,
          {
            step: o("WAWebSettingsConst").SettingsSteps.Chats,
            id: "spellcheck",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").spellCheckTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").spellCheckTitle()),
              String(o("WAWebSettingsFBT").spellCheckSubtitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Chats,
            id: "emoji",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").emojiReplacementTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").emojiReplacementTitle()),
              String(o("WAWebSettingsFBT").emojiReplacementSubtitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Chats,
            id: "enter",
            isAvailable: !0,
            title: o("WAWebSettingsFBT").enterIsSendTitle,
            searchCriteria: [
              String(o("WAWebSettingsFBT").enterIsSendTitle()),
              String(o("WAWebSettingsFBT").enterIsSendSubtitle()),
            ]
              .join(" ")
              .toLowerCase(),
          },
          I,
          {
            step: o("WAWebSettingsConst").SettingsSteps.KeyboardShortcuts,
            id: "keyboard_shortcuts",
            isAvailable: !0,
            searchCriteria: String(
              o("WAWebSettingsFBT").keyboardShortcutsTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").keyboardShortcutsTitle,
            secondaryTitle:
              o("WAWebSettingsFBT").keyboardShortcutsSecondaryTitle,
            testid: "li-keyboard-shortcuts",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
              .KEYBOARD_SHORTCUTS,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Lab,
            id: "web_lab",
            isAvailable: o("WAWebLabGating").isWebLabEnabled,
            searchCriteria: (
              String(o("WAWebLabStrings").labTitle()) +
              " " +
              String(o("WAWebLabStrings").labProgrammeName())
            ).toLowerCase(),
            title: o("WAWebLabStrings").labTitle,
            secondaryTitle: o("WAWebLabStrings").labSecondaryTitle,
            testid: "li-web-lab",
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Help,
            id: "help",
            isAvailable: !0,
            searchCriteria: String(
              o("WAWebSettingsFBT").helpTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").helpTitle,
            secondaryTitle: o("WAWebSettingsFBT").helpSecondaryTitle,
            testid: "li-help",
            wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE.HELP,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Help,
            id: "help_center",
            isAvailable: !0,
            searchCriteria: String(
              o("WAWebSettingsFBT").helpCenterTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").helpCenterTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Help,
            id: "contact_us",
            isAvailable: !0,
            searchCriteria: String(o("WAWebSettingsFBT").contactUsTitle()),
            title: o("WAWebSettingsFBT").contactUsTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Help,
            id: "send_feedback",
            isAvailable: function () {
              return o("WAWebABProps").getABPropConfigValue(
                "web_internal_in_app_bug_reporting_enable",
              );
            },
            searchCriteria: String(
              o("WAWebSettingsFBT").sendFeedbackTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").sendFeedbackTitle,
            testid: "li-send-feedback",
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.NewsletterReports,
            id: "newsletter_reports",
            isAvailable: o("WAWebNewsletterCommonGatingUtils")
              .isNewsletterReportsEnabled,
            searchCriteria: String(
              o("WAWebSettingsFBT").newsletterReportsTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").newsletterReportsTitle,
            testid: "li-newsletter-reports",
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Help,
            id: "terms",
            isAvailable: !0,
            searchCriteria: String(
              o("WAWebSettingsFBT").termsTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").termsTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.DeleteAccount,
            id: "delete_account",
            isAvailable: o("WAWebSettings").isDeleteAccountAvailable,
            searchCriteria: String(
              o("WAWebSettingsFBT").deleteAccountTitle(),
            ).toLowerCase(),
            title: o("WAWebSettingsFBT").deleteAccountTitle,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.Bugnub,
            id: "bugnub",
            isAvailable: r("gkx")("9092"),
            searchCriteria: "Report a bug",
            title: function () {
              return "Report a bug";
            },
            secondaryTitle: function () {
              return "Tell us what went wrong";
            },
            isDevOnly: !0,
          },
          {
            step: o("WAWebSettingsConst").SettingsSteps.DownloadLogs,
            id: "download_logs",
            isAvailable: function () {
              return (
                r("gkx")("9092") ||
                o("WAWebABProps").getABPropConfigValue(
                  "enable_web_log_download",
                )
              );
            },
            searchCriteria: "download logs",
            title: function () {
              return "Download logs";
            },
          },
        ]
          .concat(
            r("gkx")("16539")
              ? [
                  {
                    step: o("WAWebSettingsConst").SettingsSteps.Developer,
                    id: "developer",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerTitle,
                    secondaryTitle:
                      o("WAWebSettingsFBT").developerSecondaryTitle,
                    testid: "li-developer",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                  {
                    step: o("WAWebSettingsConst").SettingsSteps
                      .DeveloperABProps,
                    id: "developer_abprops",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerABPropsTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerABPropsTitle,
                    testid: "li-developer-abprops",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                  {
                    step: o("WAWebSettingsConst").SettingsSteps
                      .DeveloperGroupABProps,
                    id: "developer_group_abprops",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerGroupABPropsTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerGroupABPropsTitle,
                    testid: "li-developer-group-abprops",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                  {
                    step: o("WAWebSettingsConst").SettingsSteps
                      .DeveloperInfraSettings,
                    id: "developer_infra_settings",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerInfraSettingsTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerInfraSettingsTitle,
                    testid: "li-developer-infra",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                  {
                    step: o("WAWebSettingsConst").SettingsSteps
                      .DeveloperWWWSettings,
                    id: "developer_www_settings",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerWWWSettingsTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerWWWSettingsTitle,
                    testid: "li-developer-www",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                  {
                    step: o("WAWebSettingsConst").SettingsSteps
                      .DeveloperLabyrinthDebug,
                    id: "developer_labyrinth_debug",
                    isAvailable: r("gkx")("16539"),
                    searchCriteria: String(
                      o("WAWebSettingsFBT").developerLabyrinthDebugTitle(),
                    ),
                    title: o("WAWebSettingsFBT").developerLabyrinthDebugTitle,
                    testid: "li-developer-labyrinth-debug",
                    wamName: o("WAWebWamEnumSettingsItemType")
                      .SETTINGS_ITEM_TYPE.DEVELOPER,
                    isDevOnly: !0,
                  },
                ]
              : [],
            [
              {
                step: o("WAWebSettingsConst").SettingsSteps.Logout,
                id: "logout",
                isAvailable: !0,
                searchCriteria: String(o("WAWebSettingsFBT").logoutTitle()),
                title: o("WAWebSettingsFBT").logoutTitle,
                wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
                  .LOGOUT,
                testid: "li-logout",
                color: "critical",
              },
              {
                step: o("WAWebSettingsConst").SettingsSteps.Profile,
                id: "profile",
                isAvailable: function () {
                  return o("WAWebSettingGatingUtils").isMeTabEnabled();
                },
                searchCriteria: String(o("WAWebSettingsFBT").profileTitle()),
                title: o("WAWebSettingsFBT").profileTitle,
                secondaryTitle: o("WAWebSettingsFBT").profileSecondaryTitle,
                wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
                  .PROFILE,
                testid: "li-profile",
              },
              {
                step: o("WAWebSettingsConst").SettingsSteps.Account,
                id: "account",
                isAvailable: !0,
                searchCriteria: String(o("WAWebSettingsFBT").accountTitle()),
                title: o("WAWebSettingsFBT").accountTitle,
                secondaryTitle: o("WAWebSettingsFBT").accountSecondaryTitle,
                wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
                  .ACCOUNT,
                testid: "li-account",
              },
              {
                step: o("WAWebSettingsConst").SettingsSteps.Chats,
                id: "chats",
                isAvailable: !0,
                searchCriteria: String(o("WAWebSettingsFBT").chatsTitle()),
                title: o("WAWebSettingsFBT").chatsTitle,
                secondaryTitle: o("WAWebSettingsFBT").chatsSecondaryTitle,
                wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
                  .CHATS,
                testid: "li-chats",
              },
              {
                step: o("WAWebSettingsConst").SettingsSteps.Appearance,
                id: "appearance",
                isAvailable: o("WAWebSettingGatingUtils")
                  .isAppearanceSettingsEnabled,
                searchCriteria: String(o("WAWebSettingsFBT").appearanceTitle()),
                title: o("WAWebSettingsFBT").appearanceTitle,
                secondaryTitle: o("WAWebSettingsFBT").appearanceSecondaryTitle,
                wamName: o("WAWebWamEnumSettingsItemType").SETTINGS_ITEM_TYPE
                  .APPEARANCE,
                testid: "li-appearance",
              },
              {
                step: o("WAWebSettingsConst").SettingsSteps.Divider,
                id: "divider",
                isAvailable: !0,
                title: function () {
                  return "divider";
                },
                testid: "li-divider",
              },
              _,
              f,
              y,
              C,
              v,
              h,
              b,
            ],
          )
          .filter(Boolean),
        l = i.reduce(function (e, t) {
          return (e.set(t.id, t), e);
        }, new Map()),
        s = [];
      function u(e, t) {
        for (var n of t)
          if (typeof n == "string") {
            var r = l.get(n);
            r != null && ((r.parentId = e), s.push(r));
          } else
            for (var o of Object.getOwnPropertyNames(n)) {
              var a = l.get(o);
              (a != null && ((a.parentId = e), s.push(a)), u(o, n[o]));
            }
      }
      return (u(null, k(e)), s);
    }
    function q(e) {
      return e
        ? o("WAWebSettingsConst").SettingsSteps.CallingSettingsNotifications
        : o("WAWebABProps").getABPropConfigValue(
              "wa_web_enable_granular_notifications",
            ) === !0
          ? o("WAWebSettingsConst").SettingsSteps.Calls
          : o("WAWebSettingsConst").SettingsSteps.Notifications;
    }
    function U(e) {
      var t = {};
      return e.map(function (e) {
        var n = babelHelpers.extends({}, e);
        return (
          t[n.id] == null && (t[n.id] = n),
          n.searchCriteria != null &&
            (n.searchCriteria = n.searchCriteria.toLowerCase()),
          n.parentId != null &&
            ((n.parent = t[n.parentId]),
            n.parent != null &&
              n.parent.searchCriteria != null &&
              (n.searchCriteria == null && (n.searchCriteria = ""),
              n.parent.searchCriteria != null &&
                (n.searchCriteria += n.parent.searchCriteria))),
          n
        );
      });
    }
    ((l.RequestAccountInfoSettingsItem = I),
      (l.SecuritySettingsItem = T),
      (l.DeleteAccountSettingsItem = D),
      (l.ThemeSettingsItem = P),
      (l.MediaAutoDownloadSettingsItem = N),
      (l.MediaUploadQualitySettingsItem = M),
      (l.MediaAutoDownloadQualitySettingsItem = w),
      (l.CallingSettingsItem = A),
      (l.CallingSettingsAudioItem = F),
      (l.CallingSettingsVideoItem = O),
      (l.CallingSettingsNotificationsItem = B),
      (l.getSettingsSearchHierarchy = W),
      (l.buildSearchableHierarchy = U));
  },
  98,
);
