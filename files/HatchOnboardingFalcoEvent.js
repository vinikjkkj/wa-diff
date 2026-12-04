__d(
  "HatchOnboardingFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9620"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "HatchOnboardingFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "HatchOnboardingFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("hatch_onboarding", e, s),
      c = u;
    l.default = c;
  },
  98,
);
