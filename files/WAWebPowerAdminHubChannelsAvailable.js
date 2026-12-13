__d(
  "WAWebPowerAdminHubChannelsAvailable",
  [
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterExtendedGatingUtils",
    "WAWebPowerAdminHubChannelsAndEventsEnabled",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o(
          "WAWebPowerAdminHubChannelsAndEventsEnabled",
        ).isPowerAdminHubChannelsAndEventsEnabled() &&
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebNewsletterCommonGatingUtils").isNewsletterEnabled() &&
        o("WAWebNewsletterExtendedGatingUtils").isNewsletterEnabledOnPrimary()
      );
    }
    l.isPowerAdminHubChannelsAvailable = e;
  },
  98,
);
