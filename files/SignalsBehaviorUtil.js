__d(
  "SignalsBehaviorUtil",
  ["invariant", "Promise", "promiseDone", "setTimeout"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(e, t, n) {
      return typeof e == "function" ? e(t, n) : e;
    }
    function c(e, t, n) {
      return (t - e) * n + e;
    }
    function d(e, t) {
      var n = babelHelpers.extends({}, e);
      if (t) for (var r in t) r != null && t[r] != null && (n[r] = t[r]);
      return n;
    }
    function m(t, o) {
      return (Array.isArray(t) ? t : [t]).map(function (t) {
        t.animate || s(0, 1139);
        var a = t.animate;
        function i(t) {
          var i = t.cancellationToken,
            l = t.newProps,
            s = t.oldProps,
            c = u(o, s, l),
            d = this,
            m = arguments;
          return new (e || (e = n("Promise")))(function (e, t) {
            return r("setTimeout")(function () {
              i.isCanceled ? e() : r("promiseDone")(a.apply(d, m).then(e, t));
            }, c);
          });
        }
        return babelHelpers.extends({}, t, { animate: i });
      });
    }
    ((l.resolveDuration = u),
      (l.scale = c),
      (l.resolveConfig = d),
      (l.delayStart = m));
  },
  98,
);
