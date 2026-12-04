__d(
  "WAWebHatchVmDebugCapture",
  [
    "WAHashStringToNumber",
    "WAWebHatchVmDebugCredentialRoutes",
    "WAWebHatchVmDebugRedact",
    "WAWebHatchVmDebugStore",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        "Noise channel is unavailable",
        "Noise stream ID space exhausted",
        "VM request timed out",
        "Noise request send failed",
        "VM response body arrived before headers",
        "VM sent a second response for one request",
        "VM response exceeds size limit",
        "Noise channel closed",
        "Noise response processing failed",
        "Noise reset send failed",
        "Stream handler failed",
        "Noise stream write failed",
        "Noise channel received non-binary data",
        "Noise channel received too many early frames",
        "Noise WebSocket failed",
        "Noise WebSocket closed",
        "VM request timeout is invalid",
      ]),
      s = new WeakSet(),
      u = 0;
    function c(e, t) {
      return (
        t === void 0 && (t = "request"),
        R(function () {
          var n;
          if (!o("WAWebHatchVmDebugStore").isVmDebugCaptureEnabled())
            return null;
          var r = o("WAWebHatchVmDebugRedact").redactVmPath(
              o("WAWebHatchVmTransport").serializeJarvisPath(e.path),
            ),
            a = (n = e.service) != null ? n : "daemon",
            i = o("WAWebHatchVmDebugCredentialRoutes").isVmDebugCredentialRoute(
              a,
              r,
            ),
            l = {
              kind: t,
              method: e.method,
              operation: o("WAWebHatchVmDebugRedact").vmOperation(e.method, r),
              path: r,
              requestBody: (i
                ? o("WAWebHatchVmDebugCredentialRoutes").outlineVmBody
                : o("WAWebHatchVmDebugRedact").redactVmBody)(e.body),
              service: a,
            },
            u = o("WAWebHatchVmDebugStore").startVmDebugAttempt(
              l,
              i ? C() : y(l),
            );
          return (i && s.add(u), u);
        }, null)
      );
    }
    function d(e) {
      return c(e, "stream");
    }
    function m(e) {
      e != null &&
        R(
          function () {
            return o("WAWebHatchVmDebugStore").markVmDebugAttemptSent(e);
          },
          void 0,
        );
    }
    function p(e, t) {
      e != null &&
        R(
          function () {
            return o("WAWebHatchVmDebugStore").finishVmDebugAttempt(
              e,
              b(t, s.has(e)),
            );
          },
          void 0,
        );
    }
    function _(e, t) {
      S(e, function (e) {
        return o("WAWebHatchVmDebugStore").noteVmDebugStreamStatus(e, t);
      });
    }
    function f(e, t, n) {
      S(e, function (e) {
        return o("WAWebHatchVmDebugStore").noteVmDebugStreamData(e, t, n);
      });
    }
    function g(e, t, n) {
      S(e, function (e) {
        return o("WAWebHatchVmDebugStore").finishVmDebugAttempt(
          e,
          t == null
            ? { by: n, kind: "closed" }
            : { detail: v(t), kind: "failure", reason: null },
        );
      });
    }
    function h(e, t) {
      p(c(e), t);
    }
    function y(e) {
      var t = e.method,
        n = e.path,
        r = e.requestBody,
        a = e.service,
        i = r.kind === "json" ? r.text : "",
        l = r.kind === "none" ? 0 : r.byteLength,
        s = o("WAHashStringToNumber").hashStringToNumber(i);
      return [a, t, n, s, l].join("|");
    }
    function C() {
      return ((u += 1), "credential|" + u);
    }
    function b(e, t) {
      if (e.kind === "response") {
        var n = (
          t
            ? o("WAWebHatchVmDebugCredentialRoutes").outlineVmBody
            : o("WAWebHatchVmDebugRedact").redactVmBody
        )(e.body);
        return { body: n, kind: "response", statusCode: e.statusCode };
      }
      var r = e.kind === "failure" ? e.reason : null;
      return { detail: v(e.detail), kind: "failure", reason: r };
    }
    function v(t) {
      return e.has(t) ? t : "<remote detail omitted: " + t.length + " chars>";
    }
    function S(e, t) {
      e != null &&
        R(
          function () {
            return t(e);
          },
          void 0,
        );
    }
    function R(e, t) {
      try {
        return e();
      } catch (e) {
        return t;
      }
    }
    var L = {
      endStream: g,
      finishRequest: p,
      markSent: m,
      noteStreamData: f,
      noteStreamStatus: _,
      recordUnsent: h,
      startRequest: c,
      startStream: d,
    };
    l.default = L;
  },
  98,
);
