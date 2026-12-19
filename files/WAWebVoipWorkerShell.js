__d(
  "WAWebVoipWorkerShell",
  ["WALogger", "WAWebODS", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 15e3;
    function d(e) {
      var t;
      (t = e.message) != null &&
        t.includes("importScripts") &&
        r("WAWebODS").incr(
          "web.call.voip_workers.shell.import_error_after_dispose",
        );
    }
    function m(e, t) {
      (e == null || e.terminate(),
        t.type === "messageerror"
          ? r("WAWebODS").incr(
              "web.call.voip_workers.shell.pending_message_error",
            )
          : r("WAWebODS").incr("web.call.voip_workers.shell.pending_error"));
    }
    function p(t) {
      if (t != null) {
        try {
          t.addEventListener("error", d, { once: !0 });
        } catch (t) {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: could not observe shell disposal",
              ])),
          );
        }
        (t.terminate(),
          r("WAWebODS").incr("web.call.voip_workers.shell.disposed"));
      }
    }
    function _(e) {
      var t = null,
        n = null,
        a = self.performance.now() + c;
      function i() {
        var e = t;
        return (
          (t = null),
          n != null && (window.clearTimeout(n), (n = null)),
          e == null || e.removeEventListener("error", l),
          e == null || e.removeEventListener("messageerror", l),
          e
        );
      }
      function l(e) {
        (e.preventDefault(), m(i(), e));
      }
      function d() {
        p(i());
      }
      function _(e) {
        var t = i();
        if (t == null) return !1;
        if (self.performance.now() < a)
          try {
            return (e(t), !0);
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: early worker handoff failed; allocating normally",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
        return (p(t), !1);
      }
      try {
        var f = e();
        return (
          (t = f),
          f.addEventListener("error", l),
          f.addEventListener("messageerror", l),
          (n = window.setTimeout(d, c)),
          { dispose: d, tryAllocate: _ }
        );
      } catch (e) {
        return (
          d(),
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: early worker startup failed; allocating on demand",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    l.prestartVoipWorker = _;
  },
  98,
);
