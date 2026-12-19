__d(
  "WAWebVoipCleanupHealth",
  [
    "WACustomError",
    "WALogger",
    "WAWebODS",
    "WAWebVoipDeferredBootLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 3e4,
      c = 3e3,
      d = 2 * c,
      m = null;
    function p(t) {
      var n,
        a = (n = m) == null ? void 0 : n.progress;
      if (a == null || t == null || a.position !== t) return "unknown";
      try {
        return a.read();
      } catch (t) {
        return (
          o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
            function () {
              return o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [Fieldstats] cannot read worker progress",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            },
          ),
          "unavailable"
        );
      }
    }
    function _(e, t) {
      m != null && window.clearTimeout(m.timer);
      var n = window.setTimeout(function () {
          m === r && C(r, "background");
        }, u),
        r = { probe: e, progress: t, timer: n, blocked: !1, missedProbe: !1 };
      return (
        (m = r),
        function (e) {
          m === r && (window.clearTimeout(n), (m = null), f(r, e));
        }
      );
    }
    function f(e, t) {
      t === "reply" &&
        e.missedProbe &&
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            return r("WAWebODS").incr(
              "web.call.fieldstats.cleanup_progress_after_probe_timeout",
            );
          },
        );
    }
    function g(e) {
      (e.missedProbe ||
        ((e.missedProbe = !0),
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            return r("WAWebODS").incr(
              "web.call.fieldstats.cleanup_first_probe_timeout",
            );
          },
        )),
        r("WAWebODS").incr("web.call.fieldstats.cleanup_probe_timeout"));
    }
    function h() {
      var e;
      return ((e = m) == null ? void 0 : e.blocked) === !0;
    }
    function y() {
      return m == null ? null : C(m, "outgoing");
    }
    async function C(e, t) {
      var n = Date.now();
      try {
        return (await e.probe(c), (e.blocked = !1), !1);
      } catch (i) {
        if (m !== e) return !1;
        if (i instanceof o("WACustomError").TimeoutError) {
          var a = Date.now() - n;
          return a > d || a < 0
            ? !1
            : (t === "background" && (e.blocked = !0), g(e), !0);
        }
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] cleanup worker probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(i)),
          !1
        );
      }
    }
    ((l.readCleanupProgress = p),
      (l.trackVoipCleanup = _),
      (l.isCleanupWorkerBlocked = h),
      (l.checkPendingVoipCleanup = y));
  },
  98,
);
