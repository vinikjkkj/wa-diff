__d(
  "GroupRootKeyLifecycleFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9720"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "GroupRootKeyLifecycleFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "GroupRootKeyLifecycleFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("group_root_key_lifecycle", e, s),
      c = u;
    l.default = c;
  },
  98,
);
