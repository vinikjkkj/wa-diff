__d(
  "WamAiResponseViewedGenaiFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8039"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAiResponseViewedGenaiFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAiResponseViewedGenaiFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiResponseViewedGenaiFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAiResponseViewedGenaiFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_ai_response_viewed_genai", s, u),
      d = c;
    l.default = d;
  },
  98,
);
