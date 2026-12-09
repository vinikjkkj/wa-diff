__d(
  "WAWebSmbAppointmentsGating",
  ["WAWebABProps", "WAWebMobilePlatforms"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_smb_native_appointments_enabled",
        )
      );
    }
    l.isSmbAppointmentsEnabled = e;
  },
  98,
);
