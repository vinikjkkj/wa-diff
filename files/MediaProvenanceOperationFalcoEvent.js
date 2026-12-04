__d(
  "MediaProvenanceOperationFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9900"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "MediaProvenanceOperationFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "MediaProvenanceOperationFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("media_provenance_operation", e, s),
      c = u;
    l.default = c;
  },
  98,
);
