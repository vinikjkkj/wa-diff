__d(
  "BizMsgPlatformPhoneInputUtils",
  ["stripNonDigits"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /\d/,
      s = function (t, n) {
        return r("stripNonDigits")(t.substring(0, n)).length;
      },
      u = function (n, r) {
        var t = n.length;
        if (r > t) return t;
        var o = r,
          a = n.split("").findIndex(function (n, r) {
            return ((e.test(n) || r === t - 1) && o--, o < 0);
          });
        return a !== -1 ? a : t;
      },
      c = function (t, n) {
        return t.startsWith(String(n))
          ? t.substring(String(n).length).trim()
          : t;
      };
    ((l.getCaretPositionForNumbers = s),
      (l.getRestoredCaretPosition = u),
      (l.trimCountryCallingCode = c));
  },
  98,
);
