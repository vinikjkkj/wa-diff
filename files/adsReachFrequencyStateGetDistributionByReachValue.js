__d(
  "adsReachFrequencyStateGetDistributionByReachValue",
  ["adsReachFrequencyStateGetProcessedDataFromMap"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      n === void 0 && (n = !1);
      var o = [],
        a = r("adsReachFrequencyStateGetProcessedDataFromMap")(e, t),
        i = a.leftMapElement,
        l = a.ratio,
        s = a.rightMapElement,
        u = t
          .map(function (e) {
            return e.value ? e.value.length : 0;
          })
          .reduce(function (e, t) {
            return Math.max(e, t);
          });
      if (i && s)
        for (var c = 0; c < u; c++) {
          var d = c >= i.length ? 0 : i[c],
            m = c >= s.length ? 0 : s[c],
            p = d + (m - d) * l;
          (!n || p > 0) && (o[c] = p);
        }
      return o;
    }
    l.default = e;
  },
  98,
);
