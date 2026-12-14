__d(
  "AdsAMFixCAGMediaEditOptoutExperiment",
  ["AdsAMUIQualityFixExposureLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (
        (e === void 0 && (e = "cag_media_edit_cascade"),
        r("gkx")("18594") !== !0)
      )
        return !1;
      var t = r("qex")._("2923") === !0;
      return (
        r("qex")._("3439") === !0 &&
          o("AdsAMUIQualityFixExposureLogger").logAMUIQualityFixExposure(
            "am_fix_cag_media_edit_optout_ibt",
            e,
            t,
          ),
        t
      );
    }
    l.isAMFixCAGMediaEditOptoutTestArm = e;
  },
  98,
);
