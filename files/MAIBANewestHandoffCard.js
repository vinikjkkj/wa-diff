__d(
  "MAIBANewestHandoffCard",
  ["A2UIHandoffReviewReplyInFlightContext", "MAIBAMessageContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useMemo,
      p = /\"type\"\s*:\s*\"handoff_review\"/,
      _ = "[System: A2UI] ",
      f = _ + "Handoff review submitted: ",
      g = new Map(),
      h = c(null),
      y = c(g),
      C = c(!1);
    function b(e) {
      var t = e.children,
        n = e.isReplyInFlight,
        r = n === void 0 ? !1 : n,
        o = e.rowIndexFromBottom,
        a = e.submissions,
        i = a === void 0 ? g : a;
      return s.jsx(h.Provider, {
        value: o,
        children: s.jsx(y.Provider, {
          value: i,
          children: s.jsx(C.Provider, { value: r, children: t }),
        }),
      });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e) {
      var t = e.children,
        n = d(C),
        a = o("MAIBAMessageContext").useMAIBAMessageContext(),
        i = a.offlineThreadingId,
        l = m(
          function () {
            return { isReplyInFlight: n, messageKey: i };
          },
          [n, i],
        );
      return s.jsx(r("A2UIHandoffReviewReplyInFlightContext").Provider, {
        value: l,
        children: t,
      });
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e) {
      return e != null && p.test(e);
    }
    function R(e, t, n) {
      for (var r = e.length - 1; r >= 0; r--)
        if (
          !n.has(r) &&
          e[r].some(function (e) {
            var t;
            return (
              e.role !== "USER" &&
              S((t = e.content) == null ? void 0 : t.snippet)
            );
          })
        )
          return t[r];
      return null;
    }
    function L(e) {
      var t = new Map(),
        n = null;
      for (var r of e) {
        var o,
          a = (o = r.content) == null ? void 0 : o.snippet;
        if (r.role !== "USER") {
          if (S(a)) {
            var i;
            n = (i = r.offline_threading_id) != null ? i : null;
          }
        } else
          n != null &&
            a != null &&
            a.startsWith(f) &&
            (t.set(n, a.slice(_.length)), (n = null));
      }
      return t;
    }
    function E() {
      var e = o("MAIBAMessageContext").useMAIBAMessageContext(),
        t = e.rowIndexFromBottom,
        n = d(h);
      return t == null || n == null ? !1 : t > n;
    }
    function k() {
      var e,
        t = o("MAIBAMessageContext").useMAIBAMessageContext(),
        n = t.offlineThreadingId,
        r = d(y);
      return n == null ? null : (e = r.get(n)) != null ? e : null;
    }
    ((l.MAIBANewestHandoffCardProvider = b),
      (l.MAIBAHandoffCardReplyInFlightBoundary = v),
      (l.hasHandoffReviewCard = S),
      (l.findNewestHandoffCardRow = R),
      (l.findHandoffCardSubmissions = L),
      (l.useIsHandoffCardSuperseded = E),
      (l.useHandoffCardSubmission = k));
  },
  98,
);
