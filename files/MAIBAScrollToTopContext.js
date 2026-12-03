__d(
  "MAIBAScrollToTopContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useCallback,
      m = u.useContext,
      p = u.useMemo,
      _ = u.useState,
      f = {
        scrollToTopContent: null,
        setScrollToTopContent: function () {},
        setShowScrollToTop: function () {},
        showScrollToTop: !1,
      },
      g = c(f);
    function h(e) {
      var t = e.children,
        n = _(!1),
        r = n[0],
        o = n[1],
        a = _(null),
        i = a[0],
        l = a[1],
        u = d(function (e) {
          o(e);
        }, []),
        c = d(function (e) {
          l(e);
        }, []),
        m = p(
          function () {
            return {
              scrollToTopContent: i,
              setScrollToTopContent: c,
              setShowScrollToTop: u,
              showScrollToTop: r,
            };
          },
          [i, c, u, r],
        );
      return s.jsx(g.Provider, { value: m, children: t });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y() {
      return m(g);
    }
    ((l.MAIBAScrollToTopContextProvider = h),
      (l.useMAIBAScrollToTopContext = y));
  },
  98,
);
