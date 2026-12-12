__d(
  "MAIBALatestTurnBoundary",
  ["MAIBAMessageContext", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = c(null),
      p = c(null);
    function _(e) {
      var t = e.children,
        n = e.igBoostGoalCardActionability,
        r = e.userRowIndexFromBottom;
      return s.jsx(m.Provider, {
        value: r,
        children: s.jsx(p.Provider, { value: n, children: t }),
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f() {
      var e = o("MAIBAMessageContext").useMAIBAMessageContext(),
        t = e.rowIndexFromBottom,
        n = d(m);
      return t == null || n == null ? !0 : t < n;
    }
    function g(e, t) {
      var n = f(),
        r = o("MAIBAMessageContext").useMAIBAMessageContext(),
        a = r.offlineThreadingId,
        i = d(p);
      return n || i == null
        ? n
        : e != null &&
            e !== "" &&
            e === i.activeRequestID &&
            a === i.cardOfflineThreadingID &&
            i.adAccountID != null &&
            i.adAccountID !== "" &&
            t === i.targetAsset &&
            (t == null
              ? void 0
              : t.startsWith("ig_boost:" + i.adAccountID + ":")) === !0;
    }
    ((l.MAIBALatestTurnBoundaryProvider = _),
      (l.useIsInLatestTurn = f),
      (l.useIsIGBoostGoalCardActionable = g));
  },
  98,
);
