__d(
  "adsReachFrequencyStateIsConversionGoal",
  [
    "AdsAPIObjectives",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetNullableObjective",
    "adsReachFrequencyStateIsConversionGoalByEventType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("adsReachFrequencyStateGetNullableObjective")(e);
      return s(t);
    }
    function s(e) {
      return e ? [r("AdsAPIObjectives").VIDEO_VIEWS].includes(e) : !1;
    }
    function u(t) {
      var n = e(t),
        o = r("adsReachFrequencyStateIsConversionGoalByEventType")(
          r("adsReachFrequencyStateGetEvent")(t),
        );
      return n && o;
    }
    l.default = u;
  },
  98,
);
