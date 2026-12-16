__d(
  "WAWebWindowsNotificationDisplaySettings",
  [
    "WAWebSettingsSyncBridge",
    "WAWebWindowsShowNotificationBannerOption",
    "WAWebWindowsTaskbarController",
    "WAWebWindowsTaskbarNotificationOption",
    "WAWebWindowsUserPrefsNotifications",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      (o("WAWebWindowsUserPrefsNotifications").setNotificationBannerSetting(e),
        o("WAWebSettingsSyncBridge").sendSettingChange(
          "bannerNotificationDisplayMode",
          o("WAWebWindowsShowNotificationBannerOption").toDisplayMode(e),
        ));
    }
    function s(e) {
      (o(
        "WAWebWindowsTaskbarController",
      ).WATaskbarController.ChangeTaskbarNotificationSetting(e),
        o("WAWebSettingsSyncBridge").sendSettingChange(
          "unreadCounterBadgeDisplayMode",
          o("WAWebWindowsTaskbarNotificationOption").toDisplayMode(e),
        ));
    }
    ((l.saveNotificationBannerSetting = e),
      (l.saveTaskbarNotificationSetting = s));
  },
  98,
);
