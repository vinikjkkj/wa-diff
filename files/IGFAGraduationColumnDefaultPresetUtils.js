__d(
  "IGFAGraduationColumnDefaultPresetUtils",
  ["AdsCommonIGFAGraduationAudienceUtils", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e ? r("qex")._("2053") === !0 : r("qex")._("3028") === !0;
    }
    function s(t) {
      return (
        o(
          "AdsCommonIGFAGraduationAudienceUtils",
        ).isInIGFAGraduationEligibleAudience() && e(t)
      );
    }
    l.isEligibleForIGFAGraduationDefaultColumnPreset = s;
  },
  98,
);
