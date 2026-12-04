__d(
  "WamOfflineResumeFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7998"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamOfflineResumeFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamOfflineResumeFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOfflineResumeFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamOfflineResumeFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_offline_resume", s, u),
      d = c;
    l.default = d;
  },
  98,
);
