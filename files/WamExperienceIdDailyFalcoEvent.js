__d(
  "WamExperienceIdDailyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9454"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WamExperienceIdDailyFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamExperienceIdDailyFalcoEvent",
        ),
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamExperienceIdDailyFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create("wam_experience_id_daily", e, s),
      c = u;
    l.default = c;
  },
  98,
);
