__d(
  "WAWebHatchSpendChange",
  ["WAWebHatchCheckoutAmount"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = (t = e.reconfirmation) == null ? void 0 : t.previousAmount;
      if (n == null) return null;
      var r = o("WAWebHatchCheckoutAmount").formatCheckoutAmount(n, e.currency),
        a = o("WAWebHatchCheckoutAmount").formatCheckoutAmount(
          e.amount,
          e.currency,
        );
      return r == null || a == null || r === a
        ? null
        : { previous: r, updated: a };
    }
    l.hatchSpendChange = e;
  },
  98,
);
