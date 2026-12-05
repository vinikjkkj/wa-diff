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
      L = !0,
      E = 0,
      k = 0,
      I = !1,
      T = !1,
      D = null,
      x = null;
    function $() {
      return L;
    }
    function P(e) {
      (e && ae(), e !== L && ((L = e), oe()));
    }
    function N(e, t) {
      E += 1;
      var n = "vm-" + E,
        r = { index: 0, startedAt: self.performance.now(), traceId: n };
      if (!L) return r;
      ae();
      var o = Date.now(),
        a = e.kind === "stream" ? { stream: g } : null,
        i = babelHelpers.extends({}, e, a, {
          durationMs: null,
          id: n,
          startedAtMs: o,
        }),
        l = babelHelpers.extends({}, i, { outcome: f, sent: !1 }),
        s = Y(t, e.requestBody, o);
      return s == null
        ? (y.set(n, t), C.set(t, n), j(n, [l]), r)
        : (ee(s, l),
          babelHelpers.extends({}, r, {
            index: s.attempts.length,
            traceId: s.id,
          }));
    }
    function M(e) {
      var t = H(e);
      t != null && !t.sent && G(e, babelHelpers.extends({}, t, { sent: !0 }));
    }
    function w(e, t) {
      var n = H(e),
        r = n == null ? void 0 : n.stream;
      if (n != null && r != null) {
        var o = babelHelpers.extends({}, r, { statusCode: t });
        G(e, babelHelpers.extends({}, n, { sent: !0, stream: o }));
      }
    }
    function A(e, t, n) {
      var r,
        o,
        a = (r = H(e)) == null ? void 0 : r.stream;
      if (a != null) {
        var i = (o = v.get(e)) != null ? o : a,
          l =
            t === "in"
              ? { bytesIn: i.bytesIn + n, chunksIn: i.chunksIn + 1 }
              : { bytesOut: i.bytesOut + n, chunksOut: i.chunksOut + 1 };
        (v.set(e, babelHelpers.extends({}, i, l)),
          R == null && (R = self.setTimeout(Q, _)));
      }
    }
    function F(e, t, n) {
      n === void 0 && (n = O());
      var r = H(e);
      if (r != null) {
        var o = Math.round(n.finishedAt - e.startedAt),
          a = r.sent || t.kind === "response",
          i = X(e, r),
          l = babelHelpers.extends({}, i, {
            durationMs: o,
            outcome: t,
            sent: a,
          });
        (b.set(l, n.finishedAtMs), G(e, l));
      }
    }
    function O() {
      return { finishedAt: self.performance.now(), finishedAtMs: Date.now() };
    }
    function B(e) {
      return H(e) != null;
    }
    function W(e) {
      return !e.sent && e.outcome.kind !== "pending";
    }
    function q() {
      return (
        x == null && (x = Object.freeze(Array.from(h.values()).reverse())),
        x
      );
    }
    function U(e) {
      return (
        S.add(e),
        function () {
          S.delete(e);
        }
      );
    }
    function V() {
      (h.clear(),
        y.clear(),
        C.clear(),
        v.clear(),
        R != null && (self.clearTimeout(R), (R = null)),
        (k = 0),
        (x = null),
        oe());
    }
    function H(e) {
      var t,
        n = (t = h.get(e.traceId)) == null ? void 0 : t.attempts[e.index];
      return (n == null ? void 0 : n.outcome.kind) === "pending" ? n : null;
    }
    function G(e, t) {
      (z(e, t), oe());
    }
    function z(e, t) {
      var n,
        r,
        o = e.index,
        a = e.traceId,
        i = [].concat(
          (n = (r = h.get(a)) == null ? void 0 : r.attempts) != null ? n : [],
        );
      ((i[o] = t), K(a, i));
    }
    function j(e, t) {
      (K(e, t), oe());
    }
    function K(e, t) {
      var n = Object.freeze(
          t.map(function (e) {
            return Object.freeze(e);
          }),
        ),
        r = Object.freeze({ attempts: n, id: e });
      ((k += ne(r) - ne(h.get(e))), h.set(e, r));
      for (var o of h) {
        var a = o[0],
          i = o[1];
        if (h.size <= s && k <= u) break;
        (h.delete(a), (k -= ne(i)), te(a));
      }
      x = null;
    }
    function Q() {
      R = null;
      var e = !1;
      for (var t of Array.from(v.keys())) {
        var n = H(t);
        n != null && (z(t, X(t, n)), (e = !0));
      }
      (v.clear(), e && oe());
    }
    function X(e, t) {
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
    function Y(e, t, n) {
      var r = C.get(e),
        o = r == null ? null : h.get(r),
        a = o == null ? void 0 : o.attempts[o.attempts.length - 1];
      return o == null ||
        a == null ||
        o.attempts.length >= c ||
        !Z(a.outcome) ||
        JSON.stringify(a.requestBody) !== JSON.stringify(t)
        ? null
        : J(a, n)
          ? o
          : null;
    }
    function J(e, t) {
      var n,
        r = t - ((n = b.get(e)) != null ? n : e.startedAtMs);
      return r >= 0 && r <= d;
    }
    function Z(e) {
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
    function ee(e, t) {
      (h.delete(e.id), (k -= ne(e)), j(e.id, [].concat(e.attempts, [t])));
    }
    function te(e) {
      var t = y.get(e);
      (y.delete(e), t != null && C.get(t) === e && C.delete(t));
    }
    function ne(e) {
      var t = 0;
      for (var n of (r = e == null ? void 0 : e.attempts) != null ? r : []) {
        var r,
          o = n.outcome,
          a = n.requestBody,
          i = o.kind === "response" ? o.body : null;
        t += re(a) + re(i);
      }
      return t;
    }
    function re(e) {
      return (e == null ? void 0 : e.kind) === "json" ? e.text.length : 0;
    }
    function oe() {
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
    function ae() {
      I ||
        ((I = !0),
        ie(r("WAWebHatchLinkedStatusManager").getLinkedStatus()),
        r("WAWebHatchLinkedStatusManager").subscribeToLinkedStatus(
          function (e) {
            ie(e) && V();
          },
        ));
    }
    function ie(e) {
      var t,
        n = r(
          "WAWebHatchLinkedStatusManager",
        ).getLastConfirmedLinkedStatusState();
      if (n == null) return !1;
      var o =
          n === "linked" && (t = e == null ? void 0 : e.channelFbid) != null
            ? t
            : null,
        a = T && o !== D;
      return ((T = !0), (D = o), a);
    }
    ((l.isVmDebugCaptureEnabled = $),
      (l.enableVmDebugCapture = P),
      (l.startVmDebugAttempt = N),
      (l.markVmDebugAttemptSent = M),
      (l.noteVmDebugStreamStatus = w),
      (l.noteVmDebugStreamData = A),
      (l.finishVmDebugAttempt = F),
      (l.getVmDebugFinishTiming = O),
      (l.isVmDebugAttemptPending = B),
      (l.isVmDebugAttemptNotSent = W),
      (l.getVmDebugSnapshot = q),
      (l.subscribeToVmDebugStore = U),
      (l.clearVmDebugStore = V));
  },
  98,
);
