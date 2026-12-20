__d(
  "WAWebBusinessWebPageGating",
  [
    "WAWebABProps",
    "WAWebMobilePlatforms",
    "WAWebUserPrefsUsername",
    "WAWebUsernameWorkerCompatibleGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e && s();
    }
    function s() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_custom_url_edit_enabled",
        )
      );
    }
    function u(e) {
      return e != null
        ? !0
        : o("WAWebUserPrefsUsername").getUsernameState() == null &&
            o(
              "WAWebUsernameWorkerCompatibleGatingUtils",
            ).isUsernameCreationMode();
    }
    ((l.isBusinessWebPageEnabled = e),
      (l.isBusinessWebPageRolloutEnabled = s),
      (l.canCreateBusinessWebPage = u));
  },
  98,
);
