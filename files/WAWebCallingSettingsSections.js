__d(
  "WAWebCallingSettingsSections",
  ["WAWebSettingsFBT"],
  function (t, n, r, o, a, i, l) {
    var e = ["audio", "video", "notifications"],
      s = "audio";
    function u(e) {
      return e === "audio"
        ? o("WAWebSettingsFBT").callingSettingsAudioTitle()
        : e === "video"
          ? o("WAWebSettingsFBT").callingSettingsVideoTitle()
          : e === "notifications"
            ? o("WAWebSettingsFBT").callingSettingsNotificationsTitle()
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function c(e) {
      return e === "audio"
        ? o("WAWebSettingsFBT").callingSettingsAudioSecondaryTitle()
        : e === "video"
          ? o("WAWebSettingsFBT").callingSettingsVideoSecondaryTitle()
          : e === "notifications"
            ? null
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.CALLING_SETTINGS_SECTIONS = e),
      (l.DEFAULT_CALLING_SETTINGS_SECTION = s),
      (l.getCallingSettingsSectionTitle = u),
      (l.getCallingSettingsSectionSecondaryTitle = c));
  },
  98,
);
