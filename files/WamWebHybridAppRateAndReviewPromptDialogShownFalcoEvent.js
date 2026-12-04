__d(
  "WamWebHybridAppRateAndReviewPromptDialogShownFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8320"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebHybridAppRateAndReviewPromptDialogShownFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebHybridAppRateAndReviewPromptDialogShownFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebHybridAppRateAndReviewPromptDialogShownFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_hybrid_app_rate_and_review_prompt_dialog_shown",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
