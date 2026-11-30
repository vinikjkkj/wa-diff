__d(
  "AdsAMUIQualityFixesExperiment",
  ["AdsAMUIQualityFixExposureLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (r("gkx")("11239") !== !0) return !1;
      var t = r("qex")._("5735") === !0;
      return (
        e != null &&
          o("AdsAMUIQualityFixExposureLogger").logAMUIQualityFixExposure(
            "am_e2e_ui_quality_fixes_ibt",
            e,
            t,
          ),
        t
      );
    }
    l.isAMUIQualityFixesTestArm = e;
  },
  98,
);
