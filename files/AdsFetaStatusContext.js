__d(
  "AdsFetaStatusContext",
  ["AdsFetaStatusContextQuery.graphql", "RelayHooks", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.createContext,
      m = c.useCallback,
      p = c.useContext,
      _ = c.useEffect,
      f = c.useMemo,
      g = c.useRef,
      h = c.useState,
      y = d({ isMetaAccount: !1, requestFetch: function () {} }),
      C = e !== void 0 ? e : (e = n("AdsFetaStatusContextQuery.graphql"));
    function b(e) {
      var t = e.children,
        n = o("RelayHooks").useRelayEnvironment(),
        r = h(!1),
        a = r[0],
        i = r[1],
        l = g(!1),
        s = g(null),
        c = m(
          function () {
            l.current ||
              ((l.current = !0),
              (s.current = o("RelayHooks")
                .fetchQuery(n, C, {})
                .subscribe({
                  next: function (t) {
                    i(t.xfb_is_feta_account_eligible_for_flow === !0);
                  },
                })));
          },
          [n],
        );
      _(function () {
        return function () {
          var e;
          (e = s.current) == null || e.unsubscribe();
        };
      }, []);
      var d = f(
        function () {
          return { isMetaAccount: a, requestFetch: c };
        },
        [a, c],
      );
      return u.jsx(y.Provider, { value: d, children: t });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v() {
      var e = p(y),
        t = e.isMetaAccount,
        n = e.requestFetch;
      return (
        _(
          function () {
            n();
          },
          [n],
        ),
        t
      );
    }
    ((l.AdsFetaStatusProvider = b), (l.useAdsFetaStatus = v));
  },
  98,
);
