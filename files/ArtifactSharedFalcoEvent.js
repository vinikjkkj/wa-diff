__d(
  "ArtifactSharedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9597"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "ArtifactSharedFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "ArtifactSharedFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("artifact_shared", e, s),
      c = u;
    l.default = c;
  },
  98,
);
