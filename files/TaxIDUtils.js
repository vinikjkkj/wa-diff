__d(
  "TaxIDUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      for (var t = "xx.xxx.xxx/xxxx-xx", n = 0; n < e.length; n++)
        t = t.replace(/x/, e[n]);
      return t;
    }
    function l(e) {
      for (var t = "xxx.xxx.xxx-xx", n = 0; n < e.length; n++)
        t = t.replace(/x/, e[n]);
      return t;
    }
    function s(e) {
      return e.replace(/[\s-]+/g, "");
    }
    ((i.getFormattedCNPJ = e),
      (i.getFormattedCPF = l),
      (i.normalizeSSNOrEIN = s));
  },
  66,
);
