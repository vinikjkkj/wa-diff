__d(
  "PqSessionUpgradeAttemptFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9235"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "PqSessionUpgradeAttemptFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "PqSessionUpgradeAttemptFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("pq_session_upgrade_attempt", e, s),
      c = u;
    l.default = c;
  },
  98,
);
