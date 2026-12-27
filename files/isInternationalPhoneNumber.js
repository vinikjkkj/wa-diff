__d(
  "isInternationalPhoneNumber",
  ["ISOCountryCode"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^1\(?\d{3}\)?\d{7}$/,
      s = /^47\d{8}$/,
      u = /^\d{1,4}\(?\d{2,3}\)?\d{4,}$/;
    function c(t, n) {
      var o = t.replace(/[\-\s]+/g, "").replace(/^\+?0{0,2}/, "");
      return o.startsWith("0")
        ? !1
        : o.startsWith("1")
          ? e.test(o)
          : o.startsWith("47") && n === r("ISOCountryCode").NO
            ? s.test(o)
            : u.test(o);
    }
    l.default = c;
  },
  98,
);
