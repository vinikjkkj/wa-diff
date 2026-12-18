__d(
  "WamForwardActionUserJourneyFalcoFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9640"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamForwardActionUserJourneyFalcoFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamForwardActionUserJourneyFalcoFalcoEvent",
        ),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamForwardActionUserJourneyFalcoFalcoEvent"),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamForwardActionUserJourneyFalcoFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_forward_action_user_journey_falco",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
