__d(
  "WaWindowsBackgroundRunFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("7613"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "WaWindowsBackgroundRunFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WaWindowsBackgroundRunFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create("wa_windows_background_run", e, s),
      c = u;
    l.default = c;
  },
  98,
);
