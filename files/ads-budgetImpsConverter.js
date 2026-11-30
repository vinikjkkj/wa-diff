__d(
  "ads-budgetImpsConverter",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      convertToBudget: function (t, n) {
        var e = /,/.test(n) ? n.replace(/,/g, "") : n,
          r = Number(e);
        return r ? Math.round((t / 1e3) * r) : 0;
      },
      convertToImps: function (t, n, r) {
        var e = r || 100,
          o = n * 1;
        return o ? Math.round((t / e / o) * 1e3) : 0;
      },
    };
    i.Converter = e;
  },
  66,
);
