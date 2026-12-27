__d(
  "WAWebOrgAdminRosterLocalPhoneNumberInput",
  [
    "WACountriesTrunkPrefixes",
    "WAPhoneFindCC",
    "WAWebOrgAdminGroupCandidate",
    "WAWebPhoneUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e =
        /(?:[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/g,
      s = /^(?:521|549)(?=\d{10}$)/,
      u = "011",
      c = "1",
      d = /^\D*1\D+(?:\d\D*){10,}$/,
      m =
        /^(?:(?:19|20)\d\d\s*([./-])\s*[0-3]?\d\s*\1\s*[0-3]?\d|[0-3]?\d\s*([./-])\s*[0-3]?\d\s*\2\s*(?:19|20)?\d\d)$/,
      p =
        /^(?:(?:19|20)\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])|(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])(?:19|20)\d\d)$/,
      _ = /\/\D*\d\d?\D*$|(?:\d\D*){7}\/\D*\d{3,4}\D*$/,
      f = /^\d+\.\d\d?$/,
      g = /^[0-2]?\d\.[0-5]\d\s?[-\u2013]\s?[0-2]?\d\.[0-5]\d$/,
      h = 9,
      y = 10;
    function C(e, t) {
      t === void 0 && (t = c);
      var n = E(e, t),
        r = o(
          "WAWebOrgAdminGroupCandidate",
        ).normalizeOrgAdminRosterPhoneNumberInput(n),
        a = n.replace(
          o("WAWebOrgAdminGroupCandidate").PHONE_NUMBER_INPUT_FORMATTING,
          "",
        ),
        i = (r == null ? void 0 : r.startsWith(t)) === !0;
      if (t === c || i || !T(n, a)) return r;
      var l = D(a, t);
      return P(a, l) ? (l != null ? l : r) : r != null ? r : l;
    }
    function b(e, t) {
      t === void 0 && (t = c);
      var n = E(e, t),
        r = n.replace(
          o("WAWebOrgAdminGroupCandidate").PHONE_NUMBER_INPUT_FORMATTING,
          "",
        ),
        a = C(e, t);
      return (
        a != null &&
        !o("WAWebOrgAdminGroupCandidate").CLEAR_CALL_PREFIX.test(n) &&
        !r.endsWith(a)
      );
    }
    function v(t, n) {
      var r = o("WAWebOrgAdminGroupCandidate").readPhoneNumberInput(
          t.replace(e, ""),
        ),
        a = r.replace(
          o("WAWebOrgAdminGroupCandidate").PHONE_NUMBER_INPUT_FORMATTING,
          "",
        ),
        i =
          a.startsWith(c) &&
          o(
            "WAWebOrgAdminGroupCandidate",
          ).normalizeOrgAdminRosterPhoneNumberInput(r) === a,
        l = o("WAPhoneFindCC").findCC(n),
        u = n.slice(l.length);
      return (
        (!i && [n, n.replace(s, ""), u, S(u)].includes(a)) || C(r, l) === n
      );
    }
    function S(e) {
      return e.replace(/^0/, "");
    }
    function R(e, t) {
      var n = L(t);
      if (n === c) return c;
      var r = 0,
        o = 0,
        a = !1;
      for (var i of e) {
        var l = E(i, n);
        k(l) ? ((r += 1), a || (a = !I(l, n))) : b(l, n) && (o += 1);
      }
      return (a || r >= y) && r >= h * o ? c : n;
    }
    function L(e) {
      return e == null ? c : o("WAPhoneFindCC").findCC(e);
    }
    function E(t, n) {
      return o("WAWebOrgAdminGroupCandidate").readPhoneNumberInput(
        n === c ? t : t.replace(e, ""),
      );
    }
    function k(e) {
      var t;
      return (
        !o("WAWebOrgAdminGroupCandidate").CLEAR_CALL_PREFIX.test(e) &&
        ((t = o(
          "WAWebOrgAdminGroupCandidate",
        ).normalizeOrgAdminRosterPhoneNumberInput(e)) == null
          ? void 0
          : t.startsWith(c)) === !0
      );
    }
    function I(e, t) {
      var n = C(e, t);
      return n != null && n.startsWith(t) && N(n);
    }
    function T(e, t) {
      return (
        !o("WAWebOrgAdminGroupCandidate").CLEAR_CALL_PREFIX.test(t) &&
        ![d, m, p, _, f, g].some(function (t) {
          return t.test(e);
        })
      );
    }
    function D(e, t) {
      var n,
        o,
        a,
        i = (n = r("WACountriesTrunkPrefixes")[t]) != null ? n : [],
        l = [].concat(
          e.startsWith(t) ? [e] : [],
          []
            .concat(i, [""])
            .filter(function (t) {
              return e.startsWith(t);
            })
            .sort(function (e, t) {
              return t.length - e.length;
            })
            .map(function (n) {
              return "" + t + e.slice(n.length);
            }),
        );
      return (o =
        (a = l.find(N)) != null
          ? a
          : l.find(function (t) {
              return x(t) && (e.startsWith("0") || $(t));
            })) != null
        ? o
        : null;
    }
    function x(e) {
      return (
        o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
          e,
        ) === e
      );
    }
    function $(e) {
      return ![e.slice(0, -1), e + "0"].some(x);
    }
    function P(e, t) {
      return e.startsWith("0") ? !e.startsWith(u) : t != null && N(t);
    }
    function N(e) {
      var t = o("WAPhoneFindCC").findCC(e);
      return o("WAWebPhoneUtils").isValidMobileForRegistration(
        t,
        e.slice(t.length),
      );
    }
    ((l.US_COUNTRY_CODE = c),
      (l.normalizeOrgAdminRosterLocalPhoneNumberInput = C),
      (l.isOrgAdminRosterLocalPhoneNumberInput = b),
      (l.isSameOrgAdminRosterPhoneNumber = v),
      (l.getOrgAdminRosterPhoneNumbersCountryCode = R),
      (l.getOrgAdminOwnCountryCode = L));
  },
  98,
);
