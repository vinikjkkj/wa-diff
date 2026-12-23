__d(
  "WaHatchVmCredentialsCallFailedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("10012"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WaHatchVmCredentialsCallFailedFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WaHatchVmCredentialsCallFailedFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "wa_hatch_vm_credentials_call_failed",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
