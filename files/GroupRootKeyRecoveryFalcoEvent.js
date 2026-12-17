__d(
  "GroupRootKeyRecoveryFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9719"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "GroupRootKeyRecoveryFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "GroupRootKeyRecoveryFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("group_root_key_recovery", e, s),
      c = u;
    l.default = c;
  },
  98,
);
