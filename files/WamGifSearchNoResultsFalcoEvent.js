__d(
  "WamGifSearchNoResultsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7964"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGifSearchNoResultsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGifSearchNoResultsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGifSearchNoResultsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGifSearchNoResultsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_gif_search_no_results", s, u),
      d = c;
    l.default = d;
  },
  98,
);
