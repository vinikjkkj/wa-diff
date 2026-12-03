__d(
  "MAWChangeSecurityAlertSettingForSelfApi",
  ["WmiMetadataAppSettingsWriter"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      await o("WmiMetadataAppSettingsWriter").writeAppSettingsToMetadataDb([
        { key: "allowSecurityAlertForSelf", value: e },
      ]);
    }
    l.changeSecurityAlertSettingForSelf = e;
  },
  98,
);
