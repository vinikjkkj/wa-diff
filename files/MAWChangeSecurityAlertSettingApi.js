__d(
  "MAWChangeSecurityAlertSettingApi",
  [
    "MawMpsDropDeviceNotificationsForTurnedOffSecurityAlertsPreprocessor",
    "WmiMetadataAppSettingsWriter",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      (await o("WmiMetadataAppSettingsWriter").writeAppSettingsToMetadataDb([
        { key: "allowSecurityAlert", value: e },
      ]),
        o(
          "MawMpsDropDeviceNotificationsForTurnedOffSecurityAlertsPreprocessor",
        ).setCachedShouldSaveSecurityAlert(e));
    }
    l.changeSecurityAlertSetting = e;
  },
  98,
);
