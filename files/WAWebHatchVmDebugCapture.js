__d(
  "WAWebHatchVmDebugCapture",
  [
    "WAHashStringToNumber",
    "WAWebHatchVmDebugCredentialRoutes",
    "WAWebHatchVmDebugRedact",
    "WAWebHatchVmDebugStore",
    "WAWebHatchVmTransport",
    "WAWebPonyfillsIdleCallback",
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
      s = 1e3,
      u = 4194304,
      c = 50,
      d = new WeakSet(),
      m = new Map(),
      p = 0,
      _ = 0,
      f = 0;
    function g(e, t) {
      return (
        t === void 0 && (t = "request"),
        N(function () {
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
            s = o("WAWebHatchVmDebugStore").startVmDebugAttempt(
              l,
              i ? D() : T(l),
            );
          return (i && d.add(s), s);
        }, null)
      );
    }
    function h(e) {
      return g(e, "stream");
    }
    function y(e) {
      e != null &&
        N(
          function () {
            return o("WAWebHatchVmDebugStore").markVmDebugAttemptSent(e);
          },
          void 0,
        );
    }
    function C(e, t) {
      P(e, function (e) {
        var n =
          t.kind === "response"
            ? o("WAWebHatchVmDebugStore").getVmDebugFinishTiming()
            : void 0;
        (n == null || !L(e, t, n)) && I(e, t, n);
      });
    }
    function b(e, t) {
      P(e, function (e) {
        return o("WAWebHatchVmDebugStore").noteVmDebugStreamStatus(e, t);
      });
    }
    function v(e, t, n) {
      P(e, function (e) {
        return o("WAWebHatchVmDebugStore").noteVmDebugStreamData(e, t, n);
      });
    }
    function S(e, t, n) {
      P(e, function (e) {
        return o("WAWebHatchVmDebugStore").finishVmDebugAttempt(
          e,
          t == null
            ? { by: n, kind: "closed" }
            : { detail: $(t), kind: "failure", reason: null },
        );
      });
    }
    function R(e, t) {
      C(g(e), t);
    }
    function L(e, t, n) {
      var r = t.kind === "response" ? t.body : null;
      if (
        r == null ||
        !o("WAWebHatchVmDebugRedact").vmDebugBodyNeedsParsing(r) ||
        m.size >= c ||
        _ + r.byteLength > u
      )
        return !1;
      f += 1;
      var a = f;
      (m.set(a, { byteLength: r.byteLength, handle: e, result: t, timing: n }),
        (_ += r.byteLength));
      try {
        return (
          o("WAWebPonyfillsIdleCallback").requestIdleCallback(
            function () {
              return N(
                function () {
                  return E(a);
                },
                void 0,
              );
            },
            { timeout: s },
          ),
          !0
        );
      } catch (e) {
        return (k(a), !1);
      }
    }
    function E(e) {
      var t = k(e);
      t != null &&
        o("WAWebHatchVmDebugStore").isVmDebugAttemptPending(t.handle) &&
        I(t.handle, t.result, t.timing);
    }
    function k(e) {
      var t = m.get(e);
      return (t != null && (m.delete(e), (_ -= t.byteLength)), t);
    }
    function I(e, t, n) {
      o("WAWebHatchVmDebugStore").finishVmDebugAttempt(e, x(t, d.has(e)), n);
    }
    function T(e) {
      var t = e.method,
        n = e.path,
        r = e.requestBody,
        a = e.service,
        i = r.kind === "json" ? r.text : "",
        l = r.kind === "none" ? 0 : r.byteLength,
        s = o("WAHashStringToNumber").hashStringToNumber(i);
      return [a, t, n, s, l].join("|");
    }
    function D() {
      return ((p += 1), "credential|" + p);
    }
    function x(e, t) {
      if (e.kind === "response") {
        var n = (
          t
            ? o("WAWebHatchVmDebugCredentialRoutes").outlineVmBody
            : o("WAWebHatchVmDebugRedact").redactVmBody
        )(e.body);
        return { body: n, kind: "response", statusCode: e.statusCode };
      }
      var r = e.kind === "failure" ? e.reason : null;
      return { detail: $(e.detail), kind: "failure", reason: r };
    }
    function $(t) {
      return e.has(t) ? t : "<remote detail omitted: " + t.length + " chars>";
    }
    function P(e, t) {
      e != null &&
        N(
          function () {
            return t(e);
          },
          void 0,
        );
    }
    function N(e, t) {
      try {
        return e();
      } catch (e) {
        return t;
      }
    }
    var M = {
      endStream: S,
      finishRequest: C,
      markSent: y,
      noteStreamData: v,
      noteStreamStatus: b,
      recordUnsent: R,
      startRequest: g,
      startStream: h,
    };
    l.default = M;
  },
  98,
);
