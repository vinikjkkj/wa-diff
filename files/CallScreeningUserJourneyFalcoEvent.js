__d(
  "CallScreeningUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9840"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "CallScreeningUserJourneyFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "CallScreeningUserJourneyFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("call_screening_user_journey", e, s),
      c = u;
    l.default = c;
  },
  98,
);
