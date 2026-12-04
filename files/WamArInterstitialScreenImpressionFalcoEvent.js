__d(
  "WamArInterstitialScreenImpressionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9168"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamArInterstitialScreenImpressionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamArInterstitialScreenImpressionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamArInterstitialScreenImpressionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamArInterstitialScreenImpressionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ar_interstitial_screen_impression",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
