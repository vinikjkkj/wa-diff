__d(
  "WamPreCallUserJourneyCallsTabFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8328"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamPreCallUserJourneyCallsTabFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamPreCallUserJourneyCallsTabFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPreCallUserJourneyCallsTabFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamPreCallUserJourneyCallsTabFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_pre_call_user_journey_calls_tab",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
