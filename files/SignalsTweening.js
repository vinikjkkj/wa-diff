__d(
  "SignalsTweening",
  ["Promise", "SignalsBehaviorUtil", "SignalsEasings", "Tween"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var a = t.cancelToken,
        i = t.duration,
        l = t.easing,
        s = t.handler;
      return new (e || (e = n("Promise")))(function (e, t) {
        var n = l || o("SignalsEasings").linear,
          u = new (r("Tween"))();
        u.start(
          function (n, r) {
            a != null && a.isCanceled && (u.stop(), e());
            try {
              (s(n, r), r && e());
            } catch (e) {
              t(e);
            }
          },
          i,
          n,
        );
      });
    }
    function u(e, t, n, r, a) {
      var i = Array.isArray(t)
        ? function (e, n, r) {
            t.forEach(function (t) {
              return t(e, n, r);
            });
          }
        : t;
      function l(t, n, o) {
        var a = r(t, n, o);
        (i(a, 0, !1), e.animationChainStart && e.animationChainStart(t, n, o));
      }
      function u(e) {
        var t = e.cancellationToken,
          l = e.newProps,
          u = e.oldProps,
          c = e.target,
          d = r(c, u, l),
          m = o("SignalsBehaviorUtil").resolveDuration(n, u, l);
        return s({
          cancelToken: t,
          duration: m,
          easing: a,
          handler: i.bind(null, d),
        });
      }
      return babelHelpers.extends({}, e, {
        animate: u,
        animationChainStart: l,
        name: e.name || "",
      });
    }
    ((u.simple = function (t, n, r, o) {
      return u(
        t,
        n,
        r,
        function (e) {
          return e;
        },
        o,
      );
    }),
      (l.default = u));
  },
  98,
);
