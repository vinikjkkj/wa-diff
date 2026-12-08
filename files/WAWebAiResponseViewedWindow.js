__d(
  "WAWebAiResponseViewedWindow",
  [
    "JSResourceForInteraction",
    "WAExponentialBackoff",
    "WALogger",
    "WATimeUtils",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 1e3,
      c = 3,
      d = r("JSResourceForInteraction")("WAWebAiResponseViewedLogger").__setRef(
        "WAWebAiResponseViewedWindow",
      );
    function m(e) {
      return { responseId: e, complete: !1, exhausted: !1, run: null };
    }
    function p(e) {
      return e.run == null && !e.complete && !e.exhausted;
    }
    function _(e) {
      var t;
      ((t = e.run) == null || t.controller.abort(),
        (e.run = null),
        (e.exhausted = !1));
    }
    function f(t) {
      var n = t.canAttempt,
        a = t.isViewable,
        i = t.msg,
        l = t.state,
        d = new AbortController(),
        m = {
          attempting: !1,
          controller: d,
          visibleTime: o("WATimeUtils").unixTimeMs(),
        };
      l.run = m;
      var p = !1,
        _ = function () {
          return !d.signal.aborted && a();
        },
        f = function (n) {
          !p &&
            !d.signal.aborted &&
            ((p = !0),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[ai response viewed] producer failed",
                  ])),
              )
              .catching(n)
              .sendLogs("ai-response-viewed-hook-log-failed"));
        };
      o("WAExponentialBackoff")
        .exponentialBackoff(
          {
            minTimeout: u,
            retries: c,
            signal: d.signal,
            timeoutIncludesTaskDuration: !1,
          },
          async function (e) {
            try {
              if (!(await n(d.signal))) return "ended";
            } catch (e) {
              return (f(r("getErrorSafe")(e)), "failed");
            }
            m.attempting = !0;
            var t;
            try {
              t = await h(i, m.visibleTime, _);
            } catch (t) {
              var o = r("getErrorSafe")(t);
              return (f(o), a() ? e(o) : "ended");
            } finally {
              m.attempting = !1;
            }
            return t !== "retryable"
              ? t
              : a()
                ? e(r("err")("AI response view not logged"))
                : "ended";
          },
        )
        .then(function (e) {
          return g(l, m, e);
        })
        .catch(function (e) {
          l.run !== m ||
            d.signal.aborted ||
            ((l.run = null),
            (l.exhausted = !0),
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[ai response viewed] producer retries exhausted",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("ai-response-viewed-hook-retries-exhausted"));
        });
    }
    function g(e, t, n) {
      e.run === t &&
        ((e.run = null),
        (e.complete = n === "complete" || n === "ineligible"),
        (e.exhausted = n === "failed"));
    }
    async function h(e, t, n) {
      var r = await d.load(),
        o = r.aiResponseViewedLogger;
      return o.logResponseViewed({ msg: e, visibleTime: t, isViewable: n });
    }
    ((l.createViewWindowState = m),
      (l.canStartViewWindow = p),
      (l.endViewWindow = _),
      (l.startViewWindow = f));
  },
  98,
);
