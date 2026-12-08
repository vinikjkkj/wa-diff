__d(
  "MAIBANewestHandoffCard",
  ["MAIBAMessageContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = /\"type\"\s*:\s*\"handoff_review\"/,
      p = c(null);
    function _(e) {
      var t = e.children,
        n = e.rowIndexFromBottom;
      return s.jsx(p.Provider, { value: n, children: t });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      return e != null && m.test(e);
    }
    function g(e, t, n) {
      for (var r = e.length - 1; r >= 0; r--)
        if (
          !n.has(r) &&
          e[r].some(function (e) {
            var t;
            return (
              e.role !== "USER" &&
              f((t = e.content) == null ? void 0 : t.snippet)
            );
          })
        )
          return t[r];
      return null;
    }
    function h() {
      var e = o("MAIBAMessageContext").useMAIBAMessageContext(),
        t = e.rowIndexFromBottom,
        n = d(p);
      return t == null || n == null ? !1 : t > n;
    }
    ((l.MAIBANewestHandoffCardProvider = _),
      (l.hasHandoffReviewCard = f),
      (l.findNewestHandoffCardRow = g),
      (l.useIsHandoffCardSuperseded = h));
  },
  98,
);
