__d(
  "WAWebPowerAdminHubEventsGating",
  [
    "WAWebABProps",
    "WAWebPowerAdminHubChannelsAndEventsEnabled",
    "WAWebSharableEventGatingUtils",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub") &&
        o(
          "WAWebPowerAdminHubChannelsAndEventsEnabled",
        ).isPowerAdminHubChannelsAndEventsEnabled() &&
        o("WAWebSharableEventGatingUtils").isEventsV2OnCompanionEnabled()
      );
    }
    l.isPowerAdminHubEventsEnabled = e;
  },
  98,
);
