__d(
  "WaWebCompanionLogoutReminderFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9884"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WaWebCompanionLogoutReminderFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WaWebCompanionLogoutReminderFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "wa_web_companion_logout_reminder",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
