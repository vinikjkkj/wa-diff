__d(
  "adsReachFrequencyStateGetCurrency",
  ["getByPath"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "USD";
    function s(t, n) {
      return (
        n === void 0 && (n = e),
        r("getByPath")(t, ["accountInfo", "currency"], n) || e
      );
    }
    l.default = s;
  },
  98,
);
