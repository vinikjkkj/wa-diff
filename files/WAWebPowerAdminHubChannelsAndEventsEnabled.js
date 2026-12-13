__d(
  "WAWebPowerAdminHubChannelsAndEventsEnabled",
  ["WAWebABProps", "WAWebWorkFeature"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub") &&
        o("WAWebABProps").getABPropConfigValue(
          "web_admin_hub_channels_and_events",
        )
      );
    }
    l.isPowerAdminHubChannelsAndEventsEnabled = e;
  },
  98,
);
