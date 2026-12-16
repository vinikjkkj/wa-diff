__d(
  "AdsAdvantagePlusPortfolioUtils",
  ["AdsAPIObjectives", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !0),
        e === !0 ? r("gkx")("5445") : r("gkx")("7114")
      );
    }
    function s(t, n) {
      return (
        n === void 0 && (n = !0),
        t === r("AdsAPIObjectives").OUTCOME_SALES && e(n)
      );
    }
    ((l.isAdvantagePlusPortfolioEnabled = e),
      (l.isEligibleForAdvantagePlusPortfolio = s));
  },
  98,
);
