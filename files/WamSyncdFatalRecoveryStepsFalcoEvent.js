__d(
  "WamSyncdFatalRecoveryStepsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8035"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamSyncdFatalRecoveryStepsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamSyncdFatalRecoveryStepsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSyncdFatalRecoveryStepsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamSyncdFatalRecoveryStepsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_syncd_fatal_recovery_steps",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
