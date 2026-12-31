__d(
  "WAWebOrgAdminSearch",
  [
    "WACountriesTrunkPrefixes",
    "WAMemoizeOne",
    "WAPhoneFindCC",
    "WAWebL10NAccentFold",
    "WAWebPhoneNumberSearch",
  ],
  function (t, n, r, o, a, i, l) {
    var e = /[\'\u2018\u2019]/g,
      s =
        /(?:[\x2D\u058A\u05BE\u1400\u1806\u2010-\u2015\u2E17\u2E1A\u2E3A\u2E3B\u2E40\u2E5D\u301C\u3030\u30A0\uFE31\uFE32\uFE58\uFE63\uFF0D]|\uD803[\uDD6E\uDEAD])/g,
      u =
        /(?:[\t-\r \x2D\xA0\u058A\u05BE\u1400\u1680\u1806\u2000-\u200A\u2010-\u2015\u2028\u2029\u202F\u205F\u2E17\u2E1A\u2E3A\u2E3B\u2E40\u2E5D\u3000\u301C\u3030\u30A0\uFE31\uFE32\uFE58\uFE63\uFEFF\uFF0D]|\uD803[\uDD6E\uDEAD])+/g,
      c = /\u03C2/g,
      d = "\u03C3",
      m = /^[ -\]_a-~]*$/,
      p = /^\S*@\S*$/,
      _ = /[./]/g,
      f = /\d/;
    function g(e, t) {
      var n = new WeakMap();
      return function (r, o) {
        var a = y({ query: o }),
          i = a.digits,
          l = a.exactQuery,
          s = a.foldedQuery,
          u = a.internationalDigits,
          c = a.wordBeginnings;
        if (l != null)
          return (
            l === "" ||
            e(r).some(function (e) {
              return v(e != null ? e : "").includes(l);
            })
          );
        var d = n.get(r);
        return (
          d == null &&
            ((d = e(r).map(function (e) {
              return " " + S(e);
            })),
            n.set(r, d)),
          d.some(function (e) {
            return e.includes(s) || C(e, c);
          }) ||
            (t != null &&
              i != null &&
              t(r).some(function (e) {
                return b(e, i, u);
              }))
        );
      };
    }
    function h(e) {
      var t = y({ query: e }),
        n = t.wordBeginnings;
      return function (e) {
        return C(" " + S(e), n);
      };
    }
    var y = r("WAMemoizeOne")(function (e) {
      var t,
        n = e.query,
        r = S(n);
      return {
        digits: f.test(r)
          ? o("WAWebPhoneNumberSearch").numberSearch(r.replace(_, " "))
          : null,
        exactQuery: r === "" || p.test(n.trim()) ? v(n.trim()) : null,
        foldedQuery: r,
        internationalDigits:
          (t = r.replace(/[^+\d]/g, "").match(/^(?:\+|00)(\d*)$/)) == null
            ? void 0
            : t[1],
        wordBeginnings: r.split(" ").map(function (e) {
          return " " + e;
        }),
      };
    });
    function C(e, t) {
      return t.every(function (t) {
        return e.includes(t);
      });
    }
    function b(e, t, n) {
      var a,
        i,
        l = (a = e == null ? void 0 : e.replace(/\D/g, "")) != null ? a : "",
        s = o("WAPhoneFindCC").findCC(l),
        u = n != null ? n : "" + s + t;
      return (
        l !== "" &&
        (l.includes(t) ||
          (t.length > 2 && ("00" + l).startsWith(t)) ||
          ((i = r("WACountriesTrunkPrefixes")[s]) != null ? i : []).some(
            function (e) {
              var t = "" + s + e;
              return (
                u.length > t.length &&
                u.startsWith(t) &&
                l.startsWith("" + s + u.slice(t.length))
              );
            },
          ))
      );
    }
    function v(t) {
      return t.toLowerCase().replace(e, "'").replace(s, "-");
    }
    function S(t) {
      var n = t != null ? t : "";
      return (
        m.test(n) ? n.toLowerCase() : o("WAWebL10NAccentFold").accentFold(n)
      )
        .replace(e, "")
        .replace(u, " ")
        .replace(c, d)
        .trim();
    }
    ((l.createOrgAdminSearch = g), (l.createOrgAdminPrefixSearch = h));
  },
  98,
);
