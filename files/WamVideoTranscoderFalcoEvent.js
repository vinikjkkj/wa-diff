__d(
  "WamVideoTranscoderFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7936"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamVideoTranscoderFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamVideoTranscoderFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamVideoTranscoderFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamVideoTranscoderFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_video_transcoder", s, u),
      d = c;
    l.default = d;
  },
  98,
);
