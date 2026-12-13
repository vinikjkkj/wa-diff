__d(
  "WAWebObserveHatchBrowserTask",
  [
    "WALogger",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskCompletionSafety",
    "WAWebHatchBrowserTaskDisplay",
    "WAWebHatchBrowserTaskPresentationStore",
    "WAWebHatchBrowserTaskSnapshotStore",
    "WAWebHatchBrowserTaskState",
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
      _ = new Map(),
      f = new Map(),
      g = null,
      h = !1,
      y = 0;
    function C() {
      return (
        k(),
        o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch()
      );
    }
    function b(e, t) {
      var n = f.get(E(e));
      return n != null && (t == null || n.has(t));
    }
    function v(e, t) {
      var n;
      k();
      var r = E(e),
        o = (n = _.get(r)) != null ? n : new Set();
      _.set(r, o);
      var a = function () {
        return t();
      };
      return (
        o.add(a),
        U(a),
        function () {
          (o.delete(a), o.size === 0 && _.get(r) === o && _.delete(r));
        }
      );
    }
    function S(e, t) {
      k();
      var n = { onUpdate: t, taskID: E(e) };
      return (
        m.add(n),
        A(n),
        g == null && T(),
        function () {
          if (m.delete(n) && m.size === 0) {
            var e;
            ((e = g) == null || e.stop(),
              (g = null),
              p.clear(),
              o(
                "WAWebHatchBrowserTaskCompletionSafety",
              ).clearBrowserTaskVersionHighWater());
          }
        }
      );
    }
    function R(e) {
      var t,
        n = E(e),
        r = (t = f.get(n)) != null ? t : new Set();
      (r.add(
        o(
          "WAWebHatchBrowserTaskPresentationStore",
        ).newestHatchBrowserTaskCardGeneration(n),
      ),
        f.set(n, r));
      var a = p.get(n);
      if (a != null) {
        var i = o("WAWebHatchBrowserTaskDisplay").withLocalBrowserTaskStop(a);
        (p.set(n, i), O(n, i));
      }
      q(n);
    }
    function L(e) {
      return p.get(E(e));
    }
    function E(e) {
      return o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e);
    }
    function k() {
      h ||
        ((h = !0),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(I));
    }
    function I() {
      var e = g;
      ((g = null),
        e == null || e.stop(),
        p.clear(),
        f.clear(),
        o("WAWebRequestHatchBrowserTasks").resetLoggedMalformedBrowserTaskIDs(),
        o("WAWebHatchBrowserTaskSnapshotStore").resetBrowserTaskSnapshots(),
        o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).resetBrowserTaskCompletionSafetyForAccount(
          o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        ),
        W(),
        e != null && m.size > 0 && g == null && T());
    }
    function T() {
      y++;
      var e = new (r("WAWebHatchVmSubscription"))({
        connect: o("WAWebHatchVmConnection").connectHatchVmApi,
        kind: "computer",
        onEvent: function (n) {
          return D(n, e);
        },
        onResubscribed: function () {
          x(e);
        },
        open: function (t, n) {
          return t.openEventSubscription(
            o("WAWebHatchVmTransport").JarvisPaths.COMPUTER_SUBSCRIBE,
            n,
          );
        },
      });
      ((g = e), e.start(), x(e));
    }
    function D(t, n) {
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
        $(r.tasks, n, "stream"));
    }
    async function x(e) {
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
        g === e &&
        $(t.tasks, e, "refresh");
    }
    function $(e, t, n) {
      if (g === t) {
        var r = F(t);
        P(e);
        for (var o of e) if (!M(o, t, r, n)) return;
      }
    }
    function P(e) {
      for (var t of e)
        o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).raiseBrowserTaskVersionHighWater(E(t.browserTaskID), t.version);
    }
    function N(e, t, n) {
      return t != null && (e == null ? n === "refresh" : e < t);
    }
    function M(e, t, n, r) {
      var a;
      if (g !== t || !n()) return !1;
      var i = E(e.browserTaskID);
      if (N(e.version, (a = p.get(i)) == null ? void 0 : a.version, r))
        return !0;
      var l = w(i)
        ? o("WAWebHatchBrowserTaskDisplay").withLocalBrowserTaskStop(e)
        : e;
      return (p.set(i, l), O(i, l), !0);
    }
    function w(e) {
      return b(
        e,
        o(
          "WAWebHatchBrowserTaskPresentationStore",
        ).newestHatchBrowserTaskCardGeneration(e),
      );
    }
    function A(e) {
      var t = p.get(e.taskID);
      t != null && B(e, t);
    }
    function F(e) {
      var t = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
        n = y;
      return function () {
        return (
          t ===
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() &&
          n === y &&
          (g == null || g === e)
        );
      };
    }
    function O(e, t) {
      for (var n of Array.from(m)) n.taskID === e && B(n, t);
    }
    function B(e, t) {
      try {
        m.has(e) && p.get(e.taskID) === t && e.onUpdate(t);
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
    function W() {
      for (var e of Array.from(_.keys())) q(e);
    }
    function q(e) {
      var t = _.get(e);
      for (var n of Array.from(t != null ? t : []))
        t != null && t.has(n) && U(n);
    }
    function U(e) {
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
    ((l.getHatchBrowserTaskAccountGeneration = C),
      (l.isHatchBrowserTaskLocallyStopped = b),
      (l.subscribeToHatchBrowserTaskLocalStop = v),
      (l.observeHatchBrowserTask = S),
      (l.markHatchBrowserTaskStopped = R),
      (l.getObservedHatchBrowserTask = L),
      (l.normalizedTaskID = E));
  },
  98,
);
