__d(
  "AdsAMUIQualityFixes3Experiment",
  ["AdsAMUIQualityFixExposureLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (r("gkx")("20178") !== !0) return !1;
      var t = r("qex")._("5301") === !0;
      return (
        e != null &&
          r("qex")._("5302") === !0 &&
          o("AdsAMUIQualityFixExposureLogger").logAMUIQualityFixExposure(
            "am_e2e_ui_quality_fixes_3_ibt",
            e,
            t,
          ),
        t
      );
    }
    l.isAMUIQualityFixes3TestArm = e;
  },
  98,
);
