__d(
  "WamInlineVideoPlaybackClosedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8113"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamInlineVideoPlaybackClosedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamInlineVideoPlaybackClosedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInlineVideoPlaybackClosedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamInlineVideoPlaybackClosedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_inline_video_playback_closed",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
