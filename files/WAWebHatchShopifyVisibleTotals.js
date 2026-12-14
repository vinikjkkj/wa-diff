__d(
  "WAWebHatchShopifyVisibleTotals",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 20;
    function l(t) {
      if (t.length <= e) return t;
      var n = t.slice(0, e - 1),
        r = t.find(function (e) {
          return e.type === "total";
        });
      return r != null && !n.includes(r) ? [].concat(n, [r]) : t.slice(0, e);
    }
    i.visibleHatchShopifyTotals = l;
  },
  66,
);
