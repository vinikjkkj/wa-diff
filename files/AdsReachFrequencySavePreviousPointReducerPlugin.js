__d(
  "AdsReachFrequencySavePreviousPointReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.isConversionGoal,
            r = n.objective,
            o = n.optimization,
            a = n.point;
          return {
            isConversionGoal: e,
            objective: r,
            optimization: o,
            point: a,
          };
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
