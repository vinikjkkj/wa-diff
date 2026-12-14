__d(
  "WAWebBotReplyTimingContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useMemo,
      p = c(null);
    function _() {
      return d(p);
    }
    function f(e) {
      var t,
        n = e.children,
        r = (t = _()) == null ? void 0 : t.contentKey,
        o = m(
          function () {
            return { contentKey: r };
          },
          [r],
        );
      return s.jsx(p.Provider, { value: o, children: n });
    }
    ((f.displayName = f.name + " [from " + i.id + "]"),
      (l.BotReplyTimingContext = p),
      (l.useBotReplyTiming = _),
      (l.BotReplyUntimed = f));
  },
  98,
);
