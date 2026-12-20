__d(
  "WaHatchVmCredentialsReliabilityFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("10007"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WaHatchVmCredentialsReliabilityFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WaHatchVmCredentialsReliabilityFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "wa_hatch_vm_credentials_reliability",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
