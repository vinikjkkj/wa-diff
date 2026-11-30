__d(
  "FluxHooks",
  [
    "FluxContainerSubscriptions",
    "react",
    "shallowEqual",
    "useSubscriptionValue",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useEffect,
      d = s.useRef,
      m = s.useState;
    function p(e, t, n) {
      var o = u(
          function (n) {
            var o = t(e);
            return n != null && r("shallowEqual")(n, o) ? n : o;
          },
          [e, t],
        ),
        a = u(
          function (t) {
            var n = e.addListener(t);
            return function () {
              return n.remove();
            };
          },
          [e],
        );
      return r("useSubscriptionValue")({ getCurrentValue: o, subscribe: a });
    }
    function _(e, t, n, o) {
      o === void 0 && (o = r("shallowEqual"));
      var a = u(function (t) {
          var n = e(t);
          return t != null && o(t, n) ? t : n;
        }, n),
        i = u(function (e) {
          if (t.length === 0) return function () {};
          var n = new (r("FluxContainerSubscriptions"))("useCalculateState");
          return (
            n.setStores(t),
            n.addListener(e),
            function () {
              return n.reset();
            }
          );
        }, t),
        l = m(function () {
          return a();
        }),
        s = l[0],
        p = l[1],
        _ = function () {
          p(a);
        },
        f = d(_);
      f.current = _;
      var g = m(function () {
          return a;
        }),
        h = g[0],
        y = g[1];
      return (
        h !== a &&
          (y(function () {
            return a;
          }),
          _()),
        c(
          function () {
            var e = !1,
              t = function () {
                e || f.current();
              },
              n = i(t);
            return (
              f.current(),
              function () {
                ((e = !0), n());
              }
            );
          },
          [f, i],
        ),
        [s, p]
      );
    }
    ((l.useFluxStore = p), (l.useCalculateState = _));
  },
  98,
);
