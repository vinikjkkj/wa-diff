__d(
  "AdsManagerPixelWarningGKUtils",
  ["ODS", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "ads_manager_pixel_friction_warnings_ui";
    function u(t) {
      var n = r("gkx")("21797");
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          7720,
          s,
          n ? t + ".suppressed" : t + ".shown",
        ),
        n
      );
    }
    l.shouldHidePixelFrictionWarnings = u;
  },
  98,
);
