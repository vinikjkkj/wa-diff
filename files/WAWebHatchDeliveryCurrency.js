__d(
  "WAWebHatchDeliveryCurrency",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map([
        ["BHD", 3],
        ["BIF", 0],
        ["CLF", 4],
        ["CLP", 0],
        ["DJF", 0],
        ["GNF", 0],
        ["IQD", 3],
        ["ISK", 0],
        ["JOD", 3],
        ["JPY", 0],
        ["KMF", 0],
        ["KRW", 0],
        ["KWD", 3],
        ["LYD", 3],
        ["OMR", 3],
        ["PYG", 0],
        ["RWF", 0],
        ["TND", 3],
        ["UGX", 0],
        ["UYI", 0],
        ["UYW", 4],
        ["VND", 0],
        ["VUV", 0],
        ["XAF", 0],
        ["XOF", 0],
        ["XPF", 0],
      ]),
      l = new Set([
        "XAG",
        "XAU",
        "XBA",
        "XBB",
        "XBC",
        "XBD",
        "XDR",
        "XPD",
        "XPT",
        "XSU",
        "XTS",
        "XUA",
        "XXX",
      ]),
      s = 2;
    function u(t) {
      return l.has(t) || e.has(t);
    }
    function c(t) {
      var n;
      return l.has(t) ? 0 : (n = e.get(t)) != null ? n : s;
    }
    ((i.hatchDeliveryKnowsCurrency = u), (i.hatchDeliveryFractionDigits = c));
  },
  66,
);
