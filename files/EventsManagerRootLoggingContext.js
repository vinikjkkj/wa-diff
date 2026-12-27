__d(
  "EventsManagerRootLoggingContext",
  ["MSHFlowTrackingUtils", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useCallback,
      d = u.useContext,
      m = u.useEffect,
      p = u.useMemo,
      _ = u.useRef,
      f = u.useState,
      g = {
        flowID: null,
        genFlowID: function () {
          return Promise.resolve(null);
        },
        getFlowID: function () {
          return null;
        },
        resetFlowID: function () {},
        selectedDatasourceID: null,
        setFlowID: function () {},
        setSelectedDatasourceID: function () {},
      },
      h = s.createContext(g),
      y = s.createContext(!1);
    function C(e) {
      var t = e.children,
        n = e.dataSourceIDFromURL,
        r = e.initialFlowID,
        a = f(null),
        i = a[0],
        l = a[1],
        u = i != null ? i : n,
        d = f(r != null ? r : null),
        g = d[0],
        y = d[1],
        C = o("MSHFlowTrackingUtils").useMSHFlowTrackingMutations(),
        b = C.genFlowId,
        v = _(b);
      m(
        function () {
          v.current = b;
        },
        [b],
      );
      var S = _(r != null ? r : null),
        R = c(function () {
          return S.current;
        }, []),
        L = c(function (e) {
          ((S.current = e), y(e));
        }, []),
        E = c(async function (e) {
          if ((e === void 0 && (e = !1), !e && S.current != null))
            return S.current;
          var t = await v.current();
          return ((S.current = t), y(t), t);
        }, []),
        k = c(function () {
          ((S.current = null), y(null));
        }, []),
        I = p(
          function () {
            return {
              flowID: g,
              genFlowID: E,
              getFlowID: R,
              resetFlowID: k,
              selectedDatasourceID: u,
              setFlowID: L,
              setSelectedDatasourceID: l,
            };
          },
          [g, E, R, k, u, L],
        );
      return s.jsx(h.Provider, { value: I, children: t });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = e.children,
        n = e.dataSourceIDFromURL,
        r = e.initialFlowID,
        o = d(y);
      return o
        ? t
        : s.jsx(y.Provider, {
            value: !0,
            children: s.jsx(C, {
              dataSourceIDFromURL: n,
              initialFlowID: r,
              children: t,
            }),
          });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v() {
      return d(h);
    }
    ((l.EventsManagerRootLoggingContext = h),
      (l.EventsManagerRootLoggingContextProvider = b),
      (l.useEventsManagerLoggingContext = v));
  },
  98,
);
