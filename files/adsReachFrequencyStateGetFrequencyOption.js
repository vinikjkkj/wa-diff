__d(
  "adsReachFrequencyStateGetFrequencyOption",
  ["fbt", "AdsReachFrequencyEnvironment"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t, n, o, a) {
      a === void 0 && (a = !1);
      var i = s._(/*BTDS*/ "", [
        s._param("frequencyCap", t, [0]),
        s._plural(t),
        s._param("intervalInDays", e, [0]),
        s._plural(e),
        s._param(
          "indicator",
          r("AdsReachFrequencyEnvironment").isPlanner() ? "" : "- ",
        ),
      ]);
      return {
        interval: e,
        frequency: t,
        label: n,
        description: i,
        tooltip: o,
        isDisabled: a,
      };
    }
    l.default = e;
  },
  226,
);
