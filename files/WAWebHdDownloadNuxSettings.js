__d(
  "WAWebHdDownloadNuxSettings",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebNux",
    "WAWebSettingsConst",
    "WAWebSettingsFlowLoadable",
    "WAWebUserPrefsNuxPreferences",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u() {
      (o("WAWebUserPrefsNuxPreferences").setNUX(
        o("WAWebNux").NUX.HD_DOWNLOAD_AUTO_QUALITY,
        {
          views: o("WAWebUserPrefsNuxPreferences").getNuxMaxViews(
            o("WAWebNux").NUX.HD_DOWNLOAD_AUTO_QUALITY,
          ),
        },
      ),
        o("WAWebDrawerManager").DrawerManager.openDrawerLeft(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? {
                descriptorType: "settings",
                initialStep:
                  o("WAWebSettingsConst").SettingsSteps
                    .MediaAutoDownloadQuality,
              }
            : s.jsx(o("WAWebSettingsFlowLoadable").SettingsFlowLoadable, {
                onEnd: o("WAWebDrawerManager").closeDrawerLeft,
                initialStep:
                  o("WAWebSettingsConst").SettingsSteps
                    .MediaAutoDownloadQuality,
              }),
        ));
    }
    l.openAutoDownloadQualitySettingFromNux = u;
  },
  98,
);
