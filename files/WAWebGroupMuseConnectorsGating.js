__d(
  "WAWebGroupMuseConnectorsGating",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_connectors_enabled",
        ) === !0 &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_standard_bot_profile_group_enabled",
        ) === !0 &&
        o("WAWebABProps").getABPropConfigValue("ai_group_muse_soak_enabled") ===
          !0 &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_group_muse_companion_enabled",
        ) === !0 &&
        o("WAWebABProps").getABPropConfigValue("ai_group_muse_enabled") === !0
      );
    }
    l.isGroupMuseConnectorsEnabled = e;
  },
  98,
);
