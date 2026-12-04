__d(
  "WamWebAppRateAndReviewDialogShownFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7990"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebAppRateAndReviewDialogShownFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebAppRateAndReviewDialogShownFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebAppRateAndReviewDialogShownFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_app_rate_and_review_dialog_shown",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
