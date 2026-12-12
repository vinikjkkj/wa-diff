__d(
  "WAWebOpenCallingSettingsAction",
  [
    "WAWebCallingSettingsGating",
    "WAWebCallingSettingsModalLoadable",
    "WAWebCallingSettingsSections",
    "WAWebModalManager",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return (
        e === void 0 &&
          (e = o(
            "WAWebCallingSettingsSections",
          ).DEFAULT_CALLING_SETTINGS_SECTION),
        o("WAWebCallingSettingsGating").getCallingSettingsSurface() !==
        o("WAWebCallingSettingsGating").CallingSettingsSurface.Modal
          ? !1
          : (o("WAWebModalManager").ModalManager.open(
              s.jsx(
                o("WAWebCallingSettingsModalLoadable")
                  .WAWebCallingSettingsModalLoadable,
                {
                  initialSection: e,
                  onClose: o("WAWebModalManager").closeModalManager,
                },
              ),
            ),
            !0)
      );
    }
    l.openCallingSettingsForSurface = u;
  },
  98,
);
