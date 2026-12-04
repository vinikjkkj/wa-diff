__d(
  "WamWebHybridAppRateAndReviewRequestedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8333"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebHybridAppRateAndReviewRequestedFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebHybridAppRateAndReviewRequestedFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebHybridAppRateAndReviewRequestedFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_hybrid_app_rate_and_review_requested",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
