__d(
  "WamOfflineResumeStageFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8128"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamOfflineResumeStageFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamOfflineResumeStageFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOfflineResumeStageFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOfflineResumeStageFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_offline_resume_stage", s, u),
      d = c;
    l.default = d;
  },
  98,
);
