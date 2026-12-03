__d(
  "MAWGetSecurityAlertSettingForSelfAndContactApi",
  ["WmiMetadataAppSettingsReader"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function () {
      return o(
        "WmiMetadataAppSettingsReader",
      ).bulkGetSecuritySettingsFromMetadataDb();
    };
    l.getSecurityAlertSettingForSelfAndContact = e;
  },
  98,
);
