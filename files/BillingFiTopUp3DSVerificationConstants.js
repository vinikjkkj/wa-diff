__d(
  "BillingFiTopUp3DSVerificationConstants",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        amountBody: function (t) {
          return t == null
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ "", [s._param("card", t)]);
        },
        amountHeadline: s._(/*BTDS*/ ""),
      },
      u = e;
    l.default = u;
  },
  226,
);
