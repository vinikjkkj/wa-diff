__d(
  "WAWebVoipCleanupHealth",
  ["WACustomError", "WALogger", "WAWebODS", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = 3e3,
      c = 2 * u,
      d = null;
    function m(e) {
      d != null && window.clearTimeout(d.timer);
      var t = window.setTimeout(function () {
          d === n && f(n, "background");
        }, s),
        n = { probe: e, timer: t, blocked: !1 };
      return (
        (d = n),
        function () {
          d === n && (window.clearTimeout(t), (d = null));
        }
      );
    }
    function p() {
      var e;
      return ((e = d) == null ? void 0 : e.blocked) === !0;
    }
    function _() {
      return d == null ? null : f(d, "outgoing");
    }
    async function f(t, n) {
      var a = Date.now();
      try {
        return (await t.probe(u), (t.blocked = !1), !1);
      } catch (l) {
        if (d !== t) return !1;
        if (l instanceof o("WACustomError").TimeoutError) {
          var i = Date.now() - a;
          return i > c || i < 0
            ? !1
            : (n === "background" && (t.blocked = !0),
              r("WAWebODS").incr("web.call.fieldstats.cleanup_probe_timeout"),
              !0);
        }
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] cleanup worker probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(l)),
          !1
        );
      }
    }
    ((l.trackVoipCleanup = m),
      (l.isCleanupWorkerBlocked = p),
      (l.checkPendingVoipCleanup = _));
  },
  98,
);
