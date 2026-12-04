__d(
  "WamWaffleCompanionStateLifecycleFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9085"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaffleCompanionStateLifecycleFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaffleCompanionStateLifecycleFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleCompanionStateLifecycleFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleCompanionStateLifecycleFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_waffle_companion_state_lifecycle",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
