__d(
  "adsMgmtFilterStringValueSetRenderer",
  ["fbt", "firstx", "intlList"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = function (t, n, o, a) {
        if ((a === void 0 && (a = r("intlList").CONJUNCTIONS.AND), !o.length))
          return "";
        var e = o.length,
          i = t(r("firstx")(o));
        if (e === 1) return i;
        var l = s._(/*BTDS*/ "", [s._param("count", e - 1)]);
        return r("intlList")([i, l], a);
      },
      u = e;
    l.default = u;
  },
  226,
);
