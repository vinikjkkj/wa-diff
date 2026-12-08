__d(
  "WAWebHatchBrowserTaskPresentationStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskCompletionSafety",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 200,
      c = new Map(),
      d = new Map(),
      m = new Map(),
      p = !1;
    function _(t) {
      var n = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(t);
      if (n == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-task/presentation-without-task-id",
            ])),
        );
        return;
      }
      f(n);
    }
    function f(e) {
      var t;
      y();
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
          e.browserTaskID,
        ),
        r = o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).getPushedBrowserTaskVersion(n);
      (o(
        "WAWebHatchBrowserTaskCompletionSafety",
      ).raisePushedBrowserTaskVersionHighWater(n, e.version),
        S(),
        !(
          b(e.version, (t = c.get(n)) == null ? void 0 : t.version) ||
          b(e.version, r)
        ) &&
          (c.delete(n),
          c.set(n, e),
          d.set(n, o("WATimeUtils").unixTimeMs()),
          S(),
          C(m.get(n))));
    }
    function g(e) {
      var t = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e);
      return v(t) ? void 0 : c.get(t);
    }
    function h(e, t) {
      var n;
      y();
      var r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        a = (n = m.get(r)) != null ? n : new Set();
      m.set(r, a);
      var i = function () {
        return t();
      };
      return (
        a.add(i),
        function () {
          (a.delete(i), a.size === 0 && m.get(r) === a && m.delete(r));
        }
      );
    }
    function y() {
      p ||
        ((p = !0),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(function () {
          (c.clear(),
            d.clear(),
            o(
              "WAWebHatchBrowserTaskCompletionSafety",
            ).resetBrowserTaskCompletionSafetyForAccount(
              o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
            ),
            m.forEach(C));
        }));
    }
    function C(e) {
      e == null ||
        e.forEach(function (e) {
          try {
            e();
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-task/presentation-listener-failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-browser-task-presentation-listener-failed");
          }
        });
    }
    function b(e, t) {
      return e != null && t != null && e < t;
    }
    function v(e) {
      var t = d.get(e);
      return (
        t != null &&
        o("WATimeUtils").unixTimeMs() - t > o("WATimeUtils").WEEK_MILLISECONDS
      );
    }
    function S() {
      var e = [];
      for (var t of c.keys()) {
        if (c.size <= u && !v(t)) break;
        (c.delete(t), d.delete(t), e.push(t));
      }
      e.forEach(function (e) {
        return C(m.get(e));
      });
    }
    ((l.applyHatchBrowserTaskPresentationPayload = _),
      (l.applyHatchBrowserTaskPresentation = f),
      (l.getHatchBrowserTaskPresentation = g),
      (l.subscribeToHatchBrowserTaskPresentation = h));
  },
  98,
);
