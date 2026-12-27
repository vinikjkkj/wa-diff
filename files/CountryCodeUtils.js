__d(
  "CountryCodeUtils",
  ["CountryNames", "ISOCountryCode"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {};
    Object.keys(r("ISOCountryCode")).forEach(function (t) {
      e[t] = r("ISOCountryCode")[t];
    });
    function s(t) {
      var n;
      return (n = e[t]) != null ? n : null;
    }
    function u(e) {
      var t = s(e);
      if (t !== null) {
        var n;
        return (n = r("CountryNames")[t]) != null ? n : e;
      }
      return e;
    }
    function c(e) {
      var t = 127397,
        n = s(e),
        r = function (t) {
          return String.fromCodePoint.apply(String, t);
        };
      return n
        ? r(
            n.split("").map(function (e) {
              return t + e.charCodeAt(0);
            }),
          )
        : null;
    }
    ((l.getCountryName = u), (l.getCountryFlagEmoji = c));
  },
  98,
);
