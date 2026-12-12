__d(
  "WAWebCallingSettingsGating",
  ["$InternalEnum", "WAWebABProps", "WAWebEnvironment", "WAWebVoipGatingUtils"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum")({ Off: 0, Modal: 3, DrawerFlat: 4 });
    function s() {
      var t;
      return r("WAWebEnvironment").isWindows ||
        !o("WAWebVoipGatingUtils").isCallingEnabled() ||
        o("WAWebVoipGatingUtils").isUnsupportedBrowserForWebCalling()
        ? e.Off
        : (t = e.cast(
              o("WAWebABProps").getABPropConfigValue(
                "wa_web_calling_settings_mode",
              ),
            )) != null
          ? t
          : e.Off;
    }
    function u() {
      return s() !== e.Off;
    }
    function c() {
      return s() === e.DrawerFlat;
    }
    ((l.CallingSettingsSurface = e),
      (l.getCallingSettingsSurface = s),
      (l.isCallingSettingsEnabled = u),
      (l.isCallingSettingsDrawerFlat = c));
  },
  98,
);
