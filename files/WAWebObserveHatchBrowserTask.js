__d(
  "WAWebObserveHatchBrowserTask",
  [
    "WALogger",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskCompletionSafety",
    "WAWebHatchBrowserTaskSnapshotStore",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchBrowserTaskTerminalState",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "WAWebHatchVmConnection",
    "WAWebHatchVmSubscription",
    "WAWebHatchVmTransport",
    "WAWebRequestHatchBrowserTasks",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = new Set(),
      p = new Map(),
      _ = new WeakMap(),
      f = new WeakSet(),
      g = new Map(),
      h = new Set(),
      y = null,
      C = !1,
      b = 0;
    function v() {
      return (
        T(),
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
      );
    }
    function S(e) {
      return h.has(I(e));
    }
    function R(e, t) {
      var n;
      T();
      var r = I(e),
        o = (n = g.get(r)) != null ? n : new Set();
      g.set(r, o);
      var a = function () {
        return t();
      };
      return (
        o.add(a),
        z(a),
        function () {
          (o.delete(a), o.size === 0 && g.get(r) === o && g.delete(r));
        }
      );
    }
    function L(e, t, n) {
      T();
      var r = { onUpdate: t, onAcceptedTask: n, taskID: I(e) };
      return (
        m.add(r),
        B(r),
        y == null && x(),
        function () {
          if (m.delete(r) && m.size === 0) {
            var e;
            ((e = y) == null || e.stop(),
              (y = null),
              p.clear(),
              o(
                "WAWebHatchBrowserTaskCompletionSafety",
              ).clearBrowserTaskVersionHighWater());
          }
        }
      );
    }
    function E(e) {
      var t = I(e);
      h.add(t);
      var n = p.get(t);
      if (n != null) {
        var r = A(n);
        (O(t, r, _.get(n)), q(t, r));
      }
      G(t);
    }
    function k(e) {
      return p.get(I(e));
    }
    function I(e) {
      return o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e);
    }
    function T() {
      C ||
        ((C = !0),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(D));
    }
    function D() {
      var e = y;
      ((y = null),
        e == null || e.stop(),
        p.clear(),
        h.clear(),
        o("WAWebRequestHatchBrowserTasks").resetLoggedMalformedBrowserTaskIDs(),
        o("WAWebHatchBrowserTaskSnapshotStore").resetBrowserTaskSnapshots(),
        o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).resetBrowserTaskCompletionSafetyForAccount(
          o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        ),
        H(),
        e != null && m.size > 0 && y == null && x());
    }
    function x() {
      b++;
      var e = new (r("WAWebHatchVmSubscription"))({
        connect: o("WAWebHatchVmConnection").connectHatchVmApi,
        kind: "computer",
        onEvent: function (n) {
          return $(n, e);
        },
        onResubscribed: function () {
          P(e);
        },
        open: function (t, n) {
          return t.openEventSubscription(
            o("WAWebHatchVmTransport").JarvisPaths.COMPUTER_SUBSCRIBE,
            n,
          );
        },
      });
      ((y = e), e.start(), P(e));
    }
    function $(t, n) {
      var r = o("WAWebHatchBrowserTask").decodeHatchComputerEvent(
        t.name,
        t.payload,
      );
      if (r == null) {
        t.name === o("WAWebHatchBrowserTask").COMPUTER_UPDATED &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-computer/subscription-undecodable",
              ])),
          );
        return;
      }
      var a = o("WAWebRequestHatchBrowserTasks").unreportedMalformedCount(
        r.malformedCount,
        r.malformedIDs,
      );
      (a > 0 &&
        o("WALogger").WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-computer/subscription-dropped malformed=",
              "",
            ])),
          a,
        ),
        N(r.tasks, n, "stream"));
    }
    async function P(e) {
      var t = await o("WAWebRequestHatchBrowserTasks")
        .requestHatchBrowserTasks()
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-computer/refresh-failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            null
          );
        });
      (t == null ? void 0 : t.kind) === "ok" &&
        y === e &&
        N(t.tasks, e, "refresh");
    }
    function N(e, t, n) {
      if (y === t) {
        var r = W(t);
        M(e);
        for (var o of e) if (!F(o, t, r, n)) return;
      }
    }
    function M(e) {
      for (var t of e)
        o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).raiseBrowserTaskVersionHighWater(I(t.browserTaskID), t.version);
    }
    function w(e, t, n) {
      return t != null && (e == null ? n === "refresh" : e < t);
    }
    function A(e) {
      return babelHelpers.extends({}, e, {
        displayState: "stopped",
        displayStatus: null,
        previewAvailable: !1,
        screenshotURL: null,
        status: "stopped",
      });
    }
    function F(e, t, n, r) {
      var o;
      if (y !== t || !n()) return !1;
      var a = I(e.browserTaskID);
      if (w(e.version, (o = p.get(a)) == null ? void 0 : o.version, r))
        return !0;
      var i = h.has(a) ? A(e) : e;
      O(a, i, e);
      var l = W(t, i);
      return (q(a, e, l), y !== t || !l() ? n() : (q(a, i), !0));
    }
    function O(e, t, n) {
      var r = p.get(e),
        o = r == null ? null : _.get(r);
      (o != null && o !== n && f.add(o), n != null && _.set(t, n), p.set(e, t));
    }
    function B(e) {
      var t = y,
        n = p.get(e.taskID);
      if (n != null) {
        var r = _.get(n),
          a = W(t, n);
        (r != null &&
          o(
            "WAWebHatchBrowserTaskTerminalState",
          ).browserTaskMessageTerminalState(r) != null &&
          U(e, r, a),
          a() && U(e, n));
      }
    }
    function W(e, t) {
      var n = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        r = b,
        a = t == null ? null : _.get(t);
      return function () {
        var t = a == null ? null : p.get(I(a.browserTaskID));
        return (
          n ===
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() &&
          r === b &&
          (y == null || y === e) &&
          (a == null ||
            (!f.has(a) && (y == null || (t != null && _.get(t) === a))))
        );
      };
    }
    function q(e, t, n) {
      for (var r of Array.from(m)) r.taskID === e && U(r, t, n);
    }
    function U(e, t, n) {
      try {
        V(e, t, n);
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-computer/observer-failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function V(e, t, n) {
      m.has(e) &&
        (n == null
          ? p.get(e.taskID) === t && e.onUpdate(t)
          : n() && (e.onAcceptedTask == null || e.onAcceptedTask(t, n)));
    }
    function H() {
      for (var e of Array.from(g.keys())) G(e);
    }
    function G(e) {
      var t = g.get(e);
      for (var n of Array.from(t != null ? t : []))
        t != null && t.has(n) && z(n);
    }
    function z(e) {
      try {
        e();
      } catch (e) {
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-computer/stop-observer-failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    ((l.getHatchBrowserTaskAccountGeneration = v),
      (l.isHatchBrowserTaskLocallyStopped = S),
      (l.subscribeToHatchBrowserTaskLocalStop = R),
      (l.observeHatchBrowserTask = L),
      (l.markHatchBrowserTaskStopped = E),
      (l.getObservedHatchBrowserTask = k),
      (l.normalizedTaskID = I));
  },
  98,
);
