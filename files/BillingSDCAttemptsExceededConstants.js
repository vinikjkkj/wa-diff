__d(
  "BillingSDCAttemptsExceededConstants",
  ["fbt", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = "https://www.facebook.com/help/contact/391647094929792",
      d = {
        attemptsExceededBody: function (t) {
          return s._(/*BTDS*/ "", [
            s._param(
              "contactSupport",
              u.jsx(t, { href: c, inline: !0, label: s._(/*BTDS*/ "") }),
            ),
          ]);
        },
        attemptsExceededBodyNew: s._(/*BTDS*/ ""),
        attemptsExceededHeader: function (t) {
          return s._(/*BTDS*/ "", [s._param("Card", t)]);
        },
        attemptsExceededPrimaryButtonLabel: s._(/*BTDS*/ ""),
      },
      m = d;
    l.default = m;
  },
  226,
);
