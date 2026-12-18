__d(
  "WAWebVoipWorkerShell",
  ["WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 15e3;
    function c(t) {
      var n = null,
        a = null,
        i = self.performance.now() + u;
      function l() {
        var e = n;
        return (
          (n = null),
          a != null && (window.clearTimeout(a), (a = null)),
          e == null || e.removeEventListener("error", c),
          e == null || e.removeEventListener("messageerror", c),
          e
        );
      }
      function c(e) {
        (e.preventDefault(), d());
      }
      function d() {
        var e;
        (e = l()) == null || e.terminate();
      }
      function m(t) {
        var n = l();
        if (n == null) return !1;
        if (self.performance.now() < i)
          try {
            return (t(n), !0);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: early worker handoff failed; allocating normally",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          }
        return (n.terminate(), !1);
      }
      try {
        var p = t();
        return (
          (n = p),
          p.addEventListener("error", c),
          p.addEventListener("messageerror", c),
          (a = window.setTimeout(d, u)),
          { dispose: d, tryAllocate: m }
        );
      } catch (e) {
        return (
          d(),
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: early worker startup failed; allocating on demand",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    l.prestartVoipWorker = c;
  },
  98,
);
