__d(
  "WAWebChatlistAppearanceSettingsGating",
  ["WAWebChatlistWDSRowsGate", "WAWebSettingGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        o("WAWebChatlistWDSRowsGate").isChatlistWDSRowsEnabled() &&
        o("WAWebSettingGatingUtils").isAppearanceSettingsEnabled()
      );
    }
    l.isChatlistAppearanceSettingsEnabled = e;
  },
  98,
);
