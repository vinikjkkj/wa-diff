__d(
  "WAWebAiResponseViewedWindow",
  [
    "JSResourceForInteraction",
    "WAExponentialBackoff",
    "WALogger",
    "WATimeUtils",
    "WAWebWamEnumAiResponseViewedMomentType",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e3,
      d = 3,
      m = r("JSResourceForInteraction")("WAWebAiResponseViewedLogger").__setRef(
        "WAWebAiResponseViewedWindow",
      );
    function p(e) {
      return { responseId: e, complete: !1, exhausted: !1, run: null };
    }
    function _(e) {
      return e.run == null && !e.complete && !e.exhausted;
    }
    function f(e) {
      var t;
      ((t = e.run) == null || t.controller.abort(),
        (e.run = null),
        (e.exhausted = !1));
    }
    function g(t) {
      var n = t.canAttempt,
        a = t.isViewable,
        i = t.moment,
        l =
          i === void 0
            ? o("WAWebWamEnumAiResponseViewedMomentType")
                .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED
            : i,
        u = t.msg,
        m = t.onComplete,
        p = t.state,
        _ = t.visibleTime,
        f = _ === void 0 ? o("WATimeUtils").unixTimeMs() : _,
        g = new AbortController(),
        b = { attempting: !1, controller: g, visibleTime: f };
      p.run = b;
      var v = !1,
        S = function () {
          return !g.signal.aborted && a();
        },
        R = function (n) {
          !v &&
            !g.signal.aborted &&
            ((v = !0),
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
            minTimeout: c,
            retries: d,
            signal: g.signal,
            timeoutIncludesTaskDuration: !1,
          },
          async function (e) {
            try {
              if (!(await n(g.signal))) return "ended";
            } catch (e) {
              return (R(r("getErrorSafe")(e)), "failed");
            }
            b.attempting = !0;
            var t;
            try {
              t = await C({
                isViewable: S,
                moment: l,
                msg: u,
                visibleTime: b.visibleTime,
              });
            } catch (t) {
              var o = r("getErrorSafe")(t);
              return (R(o), a() ? e(o) : "ended");
            } finally {
              b.attempting = !1;
            }
            return t !== "retryable"
              ? t
              : a()
                ? e(r("err")("AI response view not logged"))
                : "ended";
          },
        )
        .then(function (e) {
          h(p, b, e) && e === "complete" && y(m);
        })
        .catch(function (e) {
          p.run !== b ||
            g.signal.aborted ||
            ((p.run = null),
            (p.exhausted = !0),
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
    function h(e, t, n) {
      return e.run !== t
        ? !1
        : ((e.run = null),
          (e.complete = n === "complete" || n === "ineligible"),
          (e.exhausted = n === "failed"),
          e.complete);
    }
    function y(e) {
      try {
        e == null || e();
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[ai response viewed] completion callback failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("ai-response-viewed-hook-completion-failed");
      }
    }
    async function C(e) {
      var t = await m.load(),
        n = t.aiResponseViewedLogger;
      return n.logResponseViewed(e);
    }
    ((l.createViewWindowState = p),
      (l.canStartViewWindow = _),
      (l.endViewWindow = f),
      (l.startViewWindow = g));
  },
  98,
);
