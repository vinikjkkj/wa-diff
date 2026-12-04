__d(
  "WamGifSearchResultTappedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8337"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGifSearchResultTappedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGifSearchResultTappedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGifSearchResultTappedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGifSearchResultTappedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_gif_search_result_tapped", s, u),
      d = c;
    l.default = d;
  },
  98,
);
