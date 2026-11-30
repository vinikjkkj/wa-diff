__d(
  "adsReachFrequencyAdFormatsGetAdFormatsFromPrediction",
  ["RFPredictionAdFormatsTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return Object.keys(r("RFPredictionAdFormatsTypes"))
        .filter(function (t) {
          return e.some(function (e) {
            return e.type === r("RFPredictionAdFormatsTypes")[t];
          });
        })
        .map(function (t) {
          var n = r("RFPredictionAdFormatsTypes")[t],
            o = e.filter(function (e) {
              return e.type === n;
            });
          return {
            categories: o[0].details ? o[0].details.categories : [],
            formatType: r("RFPredictionAdFormatsTypes")[t],
          };
        });
    }
    l.default = e;
  },
  98,
);
