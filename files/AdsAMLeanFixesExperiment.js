__d(
  "AdsAMLeanFixesExperiment",
  ["AdsAMUIQualityFixExposureLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (r("gkx")("3784") !== !0) return !1;
      var t = r("qex")._("6354") === !0;
      return (
        r("qex")._("6355") === !0 &&
          o("AdsAMUIQualityFixExposureLogger").logAMUIQualityFixExposure(
            "am_lean_fixes_ibt",
            e,
            t,
          ),
        t
      );
    }
    l.isAMLeanFixesTestArm = e;
  },
  98,
);
