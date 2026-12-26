__d(
  "AdsInsightsTimeRangeUtils",
  ["AdsCommonIGFAGraduationAudienceUtils", "observeRuntimeType", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("qex")._("740") === !0;
    }
    function s() {
      return r("observeRuntimeType")(
        o(
          "AdsCommonIGFAGraduationAudienceUtils",
        ).isInIGFAGraduationEligibleAudience() && e(),
        "AdsInsightsTimeRangeUtils.isEligibleForIGFAGraduationDateRangePreset.return",
      );
    }
    ((l.isIGFAGraduationDateRangePresetEnabled = e),
      (l.isEligibleForIGFAGraduationDateRangePreset = s));
  },
  98,
);
