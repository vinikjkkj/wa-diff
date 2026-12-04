__d(
  "WAWebHatchVmDebugStore",
  ["WALogger", "WAWebHatchLinkedStatusManager", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 200,
      u = 2097152,
      c = 10,
      d = 35e3,
      m = 400,
      p = 202,
      _ = 1e3,
      f = { kind: "pending" },
      g = {
        bytesIn: 0,
        bytesOut: 0,
        chunksIn: 0,
        chunksOut: 0,
        statusCode: null,
      },
      h = new Map(),
      y = new Map(),
      C = new Map(),
      b = new WeakMap(),
      v = new Map(),
      S = new Set(),
      R = null,
      L = !1,
      E = 0,
      k = 0,
      I = !1,
      T = null,
      D = null;
    function x() {
      return L;
    }
    function $(e) {
      (e && !I && ne(), e !== L && ((L = e), te()));
    }
    function P(e, t) {
      E += 1;
      var n = "vm-" + E,
        r = { index: 0, startedAt: self.performance.now(), traceId: n };
      if (!L) return r;
      var o = Date.now(),
        a = e.kind === "stream" ? { stream: g } : null,
        i = babelHelpers.extends({}, e, a, {
          durationMs: null,
          id: n,
          startedAtMs: o,
        }),
        l = babelHelpers.extends({}, i, { outcome: f, sent: !1 }),
        s = K(t, e.requestBody, o);
      return s == null
        ? (y.set(n, t), C.set(t, n), H(n, [l]), r)
        : (Y(s, l),
          babelHelpers.extends({}, r, {
            index: s.attempts.length,
            traceId: s.id,
          }));
    }
    function N(e) {
      var t = q(e);
      t != null && !t.sent && U(e, babelHelpers.extends({}, t, { sent: !0 }));
    }
    function M(e, t) {
      var n = q(e),
        r = n == null ? void 0 : n.stream;
      if (n != null && r != null) {
        var o = babelHelpers.extends({}, r, { statusCode: t });
        U(e, babelHelpers.extends({}, n, { sent: !0, stream: o }));
      }
    }
    function w(e, t, n) {
      var r,
        o,
        a = (r = q(e)) == null ? void 0 : r.stream;
      if (a != null) {
        var i = (o = v.get(e)) != null ? o : a,
          l =
            t === "in"
              ? { bytesIn: i.bytesIn + n, chunksIn: i.chunksIn + 1 }
              : { bytesOut: i.bytesOut + n, chunksOut: i.chunksOut + 1 };
        (v.set(e, babelHelpers.extends({}, i, l)),
          R == null && (R = self.setTimeout(z, _)));
      }
    }
    function A(e, t) {
      var n = q(e);
      if (n != null) {
        var r = Math.round(self.performance.now() - e.startedAt),
          o = n.sent || t.kind === "response",
          a = j(e, n),
          i = babelHelpers.extends({}, a, {
            durationMs: r,
            outcome: t,
            sent: o,
          });
        (b.set(i, Date.now()), U(e, i));
      }
    }
    function F(e) {
      return !e.sent && e.outcome.kind !== "pending";
    }
    function O() {
      return (
        D == null && (D = Object.freeze(Array.from(h.values()).reverse())),
        D
      );
    }
    function B(e) {
      return (
        S.add(e),
        function () {
          S.delete(e);
        }
      );
    }
    function W() {
      (h.clear(),
        y.clear(),
        C.clear(),
        v.clear(),
        R != null && (self.clearTimeout(R), (R = null)),
        (k = 0),
        (D = null),
        te());
    }
    function q(e) {
      var t,
        n = (t = h.get(e.traceId)) == null ? void 0 : t.attempts[e.index];
      return (n == null ? void 0 : n.outcome.kind) === "pending" ? n : null;
    }
    function U(e, t) {
      (V(e, t), te());
    }
    function V(e, t) {
      var n,
        r,
        o = e.index,
        a = e.traceId,
        i = [].concat(
          (n = (r = h.get(a)) == null ? void 0 : r.attempts) != null ? n : [],
        );
      ((i[o] = t), G(a, i));
    }
    function H(e, t) {
      (G(e, t), te());
    }
    function G(e, t) {
      var n = Object.freeze(
          t.map(function (e) {
            return Object.freeze(e);
          }),
        ),
        r = Object.freeze({ attempts: n, id: e });
      ((k += Z(r) - Z(h.get(e))), h.set(e, r));
      for (var o of h) {
        var a = o[0],
          i = o[1];
        if (h.size <= s && k <= u) break;
        (h.delete(a), (k -= Z(i)), J(a));
      }
      D = null;
    }
    function z() {
      R = null;
      var e = !1;
      for (var t of Array.from(v.keys())) {
        var n = q(t);
        n != null && (V(t, j(t, n)), (e = !0));
      }
      (v.clear(), e && te());
    }
    function j(e, t) {
      var n,
        r = v.get(e),
        o = (n = t.stream) == null ? void 0 : n.statusCode;
      return r == null
        ? t
        : (v.delete(e),
          babelHelpers.extends({}, t, {
            stream: babelHelpers.extends({}, r, { statusCode: o }),
          }));
    }
    function K(e, t, n) {
      var r = C.get(e),
        o = r == null ? null : h.get(r),
        a = o == null ? void 0 : o.attempts[o.attempts.length - 1];
      return o == null ||
        a == null ||
        o.attempts.length >= c ||
        !X(a.outcome) ||
        JSON.stringify(a.requestBody) !== JSON.stringify(t)
        ? null
        : Q(a, n)
          ? o
          : null;
    }
    function Q(e, t) {
      var n,
        r = t - ((n = b.get(e)) != null ? n : e.startedAtMs);
      return r >= 0 && r <= d;
    }
    function X(e) {
      return (function (e) {
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "pending") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "closed")
        )
          return !1;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failure"
        )
          return !0;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "response" &&
          "statusCode" in e
        ) {
          var t = e.statusCode;
          return t >= m || t === p;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function Y(e, t) {
      (h.delete(e.id), (k -= Z(e)), H(e.id, [].concat(e.attempts, [t])));
    }
    function J(e) {
      var t = y.get(e);
      (y.delete(e), t != null && C.get(t) === e && C.delete(t));
    }
    function Z(e) {
      var t = 0;
      for (var n of (r = e == null ? void 0 : e.attempts) != null ? r : []) {
        var r,
          o = n.outcome,
          a = n.requestBody,
          i = o.kind === "response" ? o.body : null;
        t += ee(a) + ee(i);
      }
      return t;
    }
    function ee(e) {
      return (e == null ? void 0 : e.kind) === "json" ? e.text.length : 0;
    }
    function te() {
      for (var t of Array.from(S))
        try {
          t();
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-vm-debug/listener-failed ",
                  "",
                ])),
              r("getErrorSafe")(t).name,
            )
            .sendLogs("hatch-vm-debug-listener-failed");
        }
    }
    function ne() {
      ((I = !0),
        (T = re(r("WAWebHatchLinkedStatusManager").getLinkedStatus())),
        r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(
          function (e) {
            var t = re(e);
            t !== T && ((T = t), W());
          },
        ));
    }
    function re(e) {
      var t,
        n = r(
          "WAWebHatchLinkedStatusManager",
        ).getLastConfirmedLinkedStatusState();
      return n === "linked" && (t = e == null ? void 0 : e.channelFbid) != null
        ? t
        : null;
    }
    ((l.isVmDebugCaptureEnabled = x),
      (l.enableVmDebugCapture = $),
      (l.startVmDebugAttempt = P),
      (l.markVmDebugAttemptSent = N),
      (l.noteVmDebugStreamStatus = M),
      (l.noteVmDebugStreamData = w),
      (l.finishVmDebugAttempt = A),
      (l.isVmDebugAttemptNotSent = F),
      (l.getVmDebugSnapshot = O),
      (l.subscribeToVmDebugStore = B),
      (l.clearVmDebugStore = W));
  },
  98,
);
