__d(
  "WamStickerCommonQueryToStaticServerFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7925"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStickerCommonQueryToStaticServerFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStickerCommonQueryToStaticServerFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStickerCommonQueryToStaticServerFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStickerCommonQueryToStaticServerFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_sticker_common_query_to_static_server",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
