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
      p = "[System: A2UI] ",
      _ = p + "Handoff review submitted: ",
      f = new Map(),
      g = c(null),
      h = c(f);
    function y(e) {
      var t = e.children,
        n = e.rowIndexFromBottom,
        r = e.submissions,
        o = r === void 0 ? f : r;
      return s.jsx(g.Provider, {
        value: n,
        children: s.jsx(h.Provider, { value: o, children: t }),
      });
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      return e != null && m.test(e);
    }
    function b(e, t, n) {
      for (var r = e.length - 1; r >= 0; r--)
        if (
          !n.has(r) &&
          e[r].some(function (e) {
            var t;
            return (
              e.role !== "USER" &&
              C((t = e.content) == null ? void 0 : t.snippet)
            );
          })
        )
          return t[r];
      return null;
    }
    function v(e) {
      var t = new Map(),
        n = null;
      for (var r of e) {
        var o,
          a = (o = r.content) == null ? void 0 : o.snippet;
        if (r.role !== "USER") {
          if (C(a)) {
            var i;
            n = (i = r.offline_threading_id) != null ? i : null;
          }
        } else
          n != null &&
            a != null &&
            a.startsWith(_) &&
            (t.set(n, a.slice(p.length)), (n = null));
      }
      return t;
    }
    function S() {
      var e = o("MAIBAMessageContext").useMAIBAMessageContext(),
        t = e.rowIndexFromBottom,
        n = d(g);
      return t == null || n == null ? !1 : t > n;
    }
    function R() {
      var e,
        t = o("MAIBAMessageContext").useMAIBAMessageContext(),
        n = t.offlineThreadingId,
        r = d(h);
      return n == null ? null : (e = r.get(n)) != null ? e : null;
    }
    ((l.MAIBANewestHandoffCardProvider = y),
      (l.hasHandoffReviewCard = C),
      (l.findNewestHandoffCardRow = b),
      (l.findHandoffCardSubmissions = v),
      (l.useIsHandoffCardSuperseded = S),
      (l.useHandoffCardSubmission = R));
  },
  98,
);
