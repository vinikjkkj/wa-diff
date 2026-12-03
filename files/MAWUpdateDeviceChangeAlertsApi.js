__d(
  "MAWUpdateDeviceChangeAlertsApi",
  [
    "MAWBridge",
    "WmiMetadataDeviceChangeAlertsReader",
    "WmiMetadataDeviceChangeAlertsWriter",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      await o(
        "WmiMetadataDeviceChangeAlertsWriter",
      ).writeDeviceChangeAlertsToMetadataDb([e]);
      var t = [
        {
          tag: "UnArchivedSelfDeviceChangeAlerts",
          value: await o(
            "WmiMetadataDeviceChangeAlertsReader",
          ).getUnArchivedDeviceChangeAlertsCountFromMetadataDb(),
        },
      ];
      o("MAWBridge")
        .getBridge()
        .fireAndForget("event", "uiUpdate", { events: t });
    }
    l.updateDeviceChangeAlerts = e;
  },
  98,
);
