__d(
  "adsReachFrequencyAdFormatsGetBackendAdFormatsForPrediction",
  ["areEqual", "flattenArray"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var n = r("flattenArray")(
        t.map(function (e) {
          return {
            details: {
              canvas: e.formatType === "canvas",
              categories: e.categories,
            },
            type: e.formatType,
          };
        }),
      );
      return n.reduce(function (t, n) {
        for (var o = 0; o < t.length; o++)
          if ((e || (e = r("areEqual")))(t[o], n)) return t;
        return (t.push(n), t);
      }, []);
    }
    l.default = s;
  },
  98,
);
