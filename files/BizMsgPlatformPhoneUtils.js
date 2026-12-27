__d(
  "BizMsgPlatformPhoneUtils",
  ["CrossPlatformCurrentUser", "gkx", "libphonenumber-js"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["555", "711"],
      s = new RegExp("^1?(" + e.join("|") + ")\\d{7}$"),
      u = new RegExp("^\\+1(" + e.join("|") + ")\\d{7}$"),
      c = function (t) {
        return t.replace(/\D/g, "");
      },
      d = { NATIONAL: "NATIONAL", INTERNATIONAL: "INTERNATIONAL" },
      m = ["887"],
      p = new RegExp("^(" + m.join("|") + ")\\d{7}$"),
      _ = function (t) {
        switch (t) {
          case "HU":
          case "CI":
            return d.INTERNATIONAL;
          default:
            return d.NATIONAL;
        }
      },
      f = [
        {
          rule: function (t) {
            return p.test(c(t));
          },
          formatter: function (t) {
            return c(t).replace(/^(\d{3})(\d{3})(\d{4})$/, "+$1 $2-$3");
          },
        },
      ],
      g = function (t, n) {
        var e;
        return (e = f.find(function (e) {
          var r = e.rule;
          return r(t, n);
        })) == null
          ? void 0
          : e.formatter;
      },
      h = function (t, n) {
        var e = t.trim().replace(/^\++/, "");
        if (e === "") return e;
        var r = g(e, n);
        if (r != null) return r(e, n);
        var a = o("libphonenumber-js").parsePhoneNumber("+" + e, n);
        if (a == null) return t;
        if (a.countryCallingCode != null) {
          var i,
            l = (i = a.country) != null ? i : "US",
            s = _(l),
            u = a.format(s);
          return s === d.INTERNATIONAL
            ? u
            : "+" + a.countryCallingCode + " " + u.replace(/^0+/, "");
        }
        return a.formatInternational();
      },
      y = function (t, n) {
        var e = t.trim().replace(/^\++/, "");
        if (e === "") return e;
        var r = o("libphonenumber-js").parsePhoneNumber("+" + e, n);
        return r == null ? t : r.formatInternational();
      },
      C = function (t, n) {
        if (t == null) return n;
        try {
          return o("libphonenumber-js")
            .parsePhoneNumber("+" + t + n)
            .formatNational();
        } catch (e) {
          return n;
        }
      },
      b = function (t, n) {
        var e = t.trim(),
          r = n == null && !e.startsWith("+") ? "+" + e : e,
          a = o("libphonenumber-js").parsePhoneNumber(r, n);
        return {
          nationalNumber: a.nationalNumber,
          number: a.number,
          countryCallingCode: parseInt(c(a.countryCallingCode), 10),
          countryCode: a.country,
          isValid: a.isValid() === !0,
          isPossible: a.isPossible() === !0,
        };
      },
      v = function (t, n) {
        var e = new (o("libphonenumber-js").AsYouType)(n);
        return (
          e.input(t.trim()),
          c(t)
            .split("")
            .reduce(function (e, t) {
              return e.replace("x", t);
            }, e.getTemplate())
        );
      },
      S = function (t, n) {
        return (
          n === void 0 && (n = "US"),
          o("libphonenumber-js").validatePhoneNumberLength(t, n)
        );
      },
      R = function (t, n) {
        return o("libphonenumber-js").findPhoneNumbersInText(t, n);
      },
      L = function (t) {
        switch (t) {
          case "EG":
            return function (e) {
              return /^21(5|6|7|9)\d{3}$/.test(e);
            };
          case "IN":
            return function (e) {
              return /^\d{10}$/.test(e);
            };
          case "MX":
            return function (e) {
              return /^521\d{10}$/.test(e) || /^1\d{10}$/.test(e);
            };
          case "HK":
            return function (e) {
              return /^18\d{2,3}$/.test(e) || /^18(1181|5185)$/.test(e);
            };
          case "SA":
            return function (e) {
              return /^199\d{2,3}$/.test(e);
            };
          default:
            return null;
        }
      },
      E = function (t, n, a) {
        a === void 0 && (a = !1);
        var e = c(t.trim()),
          i = n == null ? "+" + e : e;
        if (o("libphonenumber-js").isPossiblePhoneNumber(i, n)) {
          if (
            ((o("CrossPlatformCurrentUser").isEmployee() ||
              o("CrossPlatformCurrentUser").isTestUser() ||
              r("gkx")("2917")) &&
              !a) ||
            (s.test(i) && !a)
          )
            return !0;
          var l = o("libphonenumber-js").isValidPhoneNumber(i, n);
          if (l) return !0;
        }
        if (n == null && u.test(i)) return !0;
        var d = L(n);
        return d != null ? d(i) : !1;
      };
    ((l.formatPhoneNumber = h),
      (l.formatPhoneNumberInternational = y),
      (l.formatPhoneNumberNational = C),
      (l.parsePhone = b),
      (l.asYouType = v),
      (l.validatePhoneLength = S),
      (l.getCountryCodes = o("libphonenumber-js").getCountries),
      (l.findPhoneNumbersInText = R),
      (l.isValidPhone = E));
  },
  98,
);
