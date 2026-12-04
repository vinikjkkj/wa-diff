__d(
  "CallPrivacySettingUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9841"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "CallPrivacySettingUserJourneyFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "CallPrivacySettingUserJourneyFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "call_privacy_setting_user_journey",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
