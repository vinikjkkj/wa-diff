__d(
  "WAWebBusinessFolderGatingUtils",
  [
    "MetaConfig",
    "WAWebABProps",
    "WAWebBusinessFolderUserPrefs",
    "WAWebMobilePlatforms",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o("WAWebABProps").getABPropConfigValue(
        "business_chats_folder_kill_switch_enabled",
        { suppressExposure: !0 },
      );
    }
    function s() {
      return r("MetaConfig")._("770");
    }
    function u() {
      return (
        !o("WAWebMobilePlatforms").isSMB() &&
        !e() &&
        o("WAWebBusinessFolderUserPrefs").getBusinessFolderSyncedActivated() &&
        s()
      );
    }
    ((l.isBusinessFolderKillSwitchEnabled = e),
      (l.isBusinessFolderWebGateEnabled = s),
      (l.isBusinessFolderOperational = u));
  },
  98,
);
