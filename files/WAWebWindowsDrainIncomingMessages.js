__d(
  "WAWebWindowsDrainIncomingMessages",
  [
    "$InternalEnum",
    "WAComms",
    "WACustomError",
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseTimeout",
    "WAWebGetMessageCache",
    "WAWebMessageQueue",
    "WAWebMessageQueueImpl",
    "WAWebODS",
    "WAWebOfflineHandler",
    "WAWebOfflineResumeUtils",
    "WAWebOneQueue",
    "WAWebWindowsBackgroundRunWam",
    "WAWebWindowsLoginOfflineDelivery",
    "cr:22371",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = 5e3,
      _ = 2e3,
      f = 50,
      g = 3,
      h = _ + 1e3,
      y = n("$InternalEnum")({
        Drained: "drained",
        StillQueued: "still_queued",
        SocketClosed: "socket_closed",
        TimedOut: "timed_out",
        Failed: "failed",
      }),
      C = Promise.resolve();
    async function b(e) {
      var t = e === void 0 ? {} : e,
        n = t.isRelogin,
        r = n === void 0 ? !1 : n,
        a = self.performance.now() + p,
        i = function () {
          return v(a, r);
        },
        l = C.then(i, i);
      C = l;
      var s = await l;
      return (
        r ||
          (await o(
            "WAWebWindowsBackgroundRunWam",
          ).saveWamBeforeBackgroundRunSocketClose()),
        s
      );
    }
    async function v(t, n) {
      var r = self.performance.now(),
        a = await R(t),
        i = Math.round(self.performance.now() - r);
      return (
        $(a),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "WindowsDrainIncomingMessages: ",
              " in ",
              " ms",
            ])),
          a,
          i,
        ),
        n ? a : await S(a, t)
      );
    }
    async function S(e, t) {
      var r =
          e === y.Drained || e === y.SocketClosed
            ? t - h
            : self.performance.now(),
        a = await (n("cr:22371") == null
          ? void 0
          : n("cr:22371").uploadBeforeRunSocketClose(r));
      if (a !== !0) return e;
      if (self.performance.now() >= t)
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "WindowsDrainIncomingMessages: no time left after the upload hold",
              ])),
          ),
          P(y.TimedOut),
          y.TimedOut
        );
      var i = await R(t);
      return (
        P(i),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "WindowsDrainIncomingMessages: ",
              " after the upload hold",
            ])),
          i,
        ),
        i
      );
    }
    async function R(e) {
      var t = e - self.performance.now();
      if (t <= 0)
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "WindowsDrainIncomingMessages: timed out waiting for an earlier drain",
              ])),
          ),
          y.TimedOut
        );
      var n = { stopped: !1 };
      try {
        return (
          await o("WAPromiseTimeout").promiseTimeout(L(n, 1), t),
          await T()
        );
      } catch (e) {
        return e instanceof o("WACustomError").TimeoutError
          ? (o("WALogger").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "WindowsDrainIncomingMessages: timed out",
                ])),
            ),
            y.TimedOut)
          : (o("WALogger").WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "WindowsDrainIncomingMessages: failed: ",
                  "",
                ])),
              r("getErrorSafe")(e).name,
            ),
            y.Failed);
      } finally {
        n.stopped = !0;
      }
    }
    async function L(e, t) {
      e.stopped ||
        (await E(e),
        !(e.stopped || !x()) &&
          (await o("WAWebWindowsLoginOfflineDelivery").waitForPingAnswer(),
          t < g && (await I()) && (await L(e, t + 1))));
    }
    async function E(e) {
      o(
        "WAWebOfflineHandler",
      ).OfflineMessageHandler.hasInitOfflineResumeManager() &&
        (await k(e, self.performance.now() + _),
        !e.stopped &&
          (o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled() &&
            (await o("WAWebOneQueue").waitForOneQueueOfflineWorkDrained()),
          !e.stopped &&
            (await o("WAWebOfflineResumeUtils").clearOfflineSnapShot())));
    }
    async function k(e, t) {
      e.stopped ||
        !D() ||
        self.performance.now() >= t ||
        (await o("WAPromiseDelays").delayMs(f), await k(e, t));
    }
    async function I() {
      return D()
        ? !0
        : o(
              "WAWebOfflineHandler",
            ).OfflineMessageHandler.hasInitOfflineResumeManager()
          ? (await o("WAWebGetMessageCache").getMessageCache().size()) > 0
          : !1;
    }
    async function T() {
      return x() ? ((await I()) ? y.StillQueued : y.Drained) : y.SocketClosed;
    }
    function D() {
      var e = o("WAWebMessageQueue").getMessageQueueDepth(),
        t = e.offline,
        n = e.online;
      return t + n > 0;
    }
    function x() {
      var e;
      return (
        ((e = o("WAComms").getComms()) == null
          ? void 0
          : e.isSocketConnected()) === !0
      );
    }
    function $(e) {
      e: {
        if (e === y.Drained) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain.drained",
          );
          break e;
        }
        if (e === y.StillQueued) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain.still_queued",
          );
          break e;
        }
        if (e === y.SocketClosed) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain.socket_closed",
          );
          break e;
        }
        if (e === y.TimedOut) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain.timed_out",
          );
          break e;
        }
        if (e === y.Failed) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain.failed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function P(e) {
      e: {
        if (e === y.Drained) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain_after_hold.drained",
          );
          break e;
        }
        if (e === y.StillQueued) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain_after_hold.still_queued",
          );
          break e;
        }
        if (e === y.SocketClosed) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain_after_hold.socket_closed",
          );
          break e;
        }
        if (e === y.TimedOut) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain_after_hold.timed_out",
          );
          break e;
        }
        if (e === y.Failed) {
          r("WAWebODS").incr(
            "web.hybrid.bridge.connection.incoming_drain_after_hold.failed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.INCOMING_DRAIN_TIMEOUT_MS = p),
      (l.IncomingDrainOutcome = y),
      (l.drainIncomingMessagesBeforeSocketClose = b));
  },
  98,
);
