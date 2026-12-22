__d(
  "WAWebCommsWorkerProxy",
  [
    "WAComms",
    "WAErrors",
    "WALogger",
    "WAWap",
    "WAWebCommsConnection",
    "WAWebCommsUnifiedSessionId",
    "WAWebCommsWorkerReady",
    "WAWebLoginTimings",
    "WAWebUserPrefsMultiDevice",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (function () {
        function e(e) {
          var t = this;
          ((this.socketId = o("WAComms").DEFAULT_SOCKET_ID),
            (this.$2 = !1),
            (this.$3 = o("WAComms").DEFAULT_SOCKET_ID),
            (this.$4 = 1),
            (this.$5 = !1),
            (this.trySoftCloseSocket = async function (e) {
              return t.$1.sendAndReceive("comms", "trySoftCloseSocket", {
                reason: e,
              });
            }),
            (this.handleStanza = function () {
              throw r("err")(
                "WAWebCommsWorkerProxy.handleStanza is not supported",
              );
            }),
            (this.setOnBeforeCastStanza = function () {
              throw r("err")(
                "WAWebCommsWorkerProxy.setOnBeforeCastStanza is not supported",
              );
            }),
            (this.getAndIncrementNextOrderedId = function () {
              throw r("err")(
                "WAWebCommsWorkerProxy.getAndIncrementNextOrderedId is not supported",
              );
            }),
            (this.socketLoopIteration = function () {
              return t.$1.sendAndReceive(
                "comms",
                "socketLoopIteration",
                void 0,
              );
            }),
            (this.waitForNetworkHealth = function () {
              return t.$1.sendAndReceive(
                "comms",
                "waitForNetworkHealth",
                void 0,
              );
            }),
            (this.stopComms = function (e) {
              t.$1.fireAndForget("comms", "stopComms", { reason: e });
            }),
            (this.closeSocket = function (e) {
              t.$1.fireAndForget("comms", "closeSocket", { reason: e });
            }),
            (this.closeSocketInDebugMode = function () {
              t.$1.fireAndForget("comms", "closeSocketInDebugMode", void 0);
            }),
            (this.closeSocketAndPreventRetry = function (e) {
              t.$1.fireAndForget("comms", "closeSocketAndPreventRetry", {
                reason: e,
              });
            }),
            (this.closeSocketAndPause = function (e) {
              ((t.$3 = t.socketId),
                t.$1.fireAndForget("comms", "closeSocketAndPause", {
                  reason: e,
                }));
            }),
            (this.closeSocketAndResume = function (e) {
              ((t.$3 = t.socketId),
                t.$1.fireAndForget("comms", "closeSocketAndResume", {
                  reason: e,
                }));
            }),
            (this.openSocketLoop = function () {
              t.$1.fireAndForget("comms", "openSocketLoop");
            }),
            (this.maybeResetSocketLoop = function () {
              t.$1.fireAndForget("comms", "maybeResetSocketLoop");
            }),
            (this.forceResetSocketLoop = function () {
              t.$1.fireAndForget("comms", "forceResetSocketLoop");
            }),
            (this.forceAbortSocketConnection = function () {
              t.$1.fireAndForget("comms", "forceAbortSocketConnection", void 0);
            }),
            (this.onStreamErrorReceived = function () {
              t.$1.fireAndForget("comms", "onStreamErrorReceived");
            }),
            (this.cancelDeadSocketTimer = function () {
              t.$1.fireAndForget("comms", "cancelDeadSocketTimer");
            }),
            (this.getMsSinceLastInboundRx = function () {
              return -1;
            }),
            (this.$1 = e));
        }
        var t = e.prototype;
        return (
          (t.updateSocketState = function (t, n) {
            ((this.$2 = t),
              n != null && (this.socketId = o("WAComms").toSocketId(n)));
          }),
          (t.isSocketConnected = function () {
            return this.$2 && this.socketId !== this.$3;
          }),
          (t.rebuildInRestartedWorker = function (t) {
            ((this.$2 = !1),
              (this.socketId = o("WAComms").DEFAULT_SOCKET_ID),
              (this.$3 = o("WAComms").DEFAULT_SOCKET_ID),
              S(this.$1, t, !1),
              this.setUnifiedSessionId(
                o("WAWebCommsUnifiedSessionId").getCommsUnifiedSessionId(),
              ),
              this.$5 && this.startHandlingRequests(),
              this.$1.fireAndForget("comms", "openSocketLoop"),
              o("WAWebCommsWorkerReady").setCommsWorkerReady(!0));
          }),
          (t.setUnifiedSessionId = function (t) {
            this.$1.fireAndForget("comms", "setUnifiedSessionId", {
              unifiedSessionId: t,
            });
          }),
          (t.sendIq = async function (t) {
            var e = this,
              n = t.attachToSocket,
              r = t.iq,
              a = t.signal,
              i = t.timeoutSeconds,
              l = i === void 0 ? 0 : i,
              s = t.type,
              u = s === void 0 ? "iq" : s;
            if (
              (await o("WAWebCommsWorkerReady").waitForCommsWorker(),
              (a == null ? void 0 : a.aborted) === !0)
            )
              throw new (o("WAErrors").Disconnected)(
                "aborted while waiting for the backend worker",
              );
            var c = this.$4++;
            a != null &&
              a.addEventListener("abort", function () {
                e.$1.fireAndForget("comms", "abortSendIq", { abortToken: c });
              });
            var d = o("WAWap").encodeStanza(r),
              m = await this.$1.sendAndReceive(
                "comms",
                "sendIq",
                {
                  iq: d,
                  attachToSocket: n,
                  timeoutSeconds: l,
                  type: u,
                  abortToken: c,
                },
                void 0,
                void 0,
                void 0,
                [d.buffer],
              );
            return o("WAWap").decodeStanza(m, function (e) {
              return Promise.resolve(e);
            });
          }),
          (t.callStanza = async function (t, n) {
            await o("WAWebCommsWorkerReady").waitForCommsWorker();
            var e = o("WAWap").encodeStanza(t);
            return this.$1.sendAndReceive(
              "comms",
              "callStanza",
              { stanza: e, flags: n },
              !0,
              void 0,
              void 0,
              [e.buffer],
            );
          }),
          (t.castStanza = function (t, n) {
            return this.castStanzaIfConnected(t, n);
          }),
          (t.castStanzaIfConnected = async function (t, n) {
            await o("WAWebCommsWorkerReady").waitForCommsWorker();
            var e = o("WAWap").encodeStanza(t),
              r = await this.$1.sendAndReceive(
                "comms",
                "castStanza",
                { stanza: e, flags: n },
                !0,
                void 0,
                void 0,
                [e.buffer],
              );
            return r !== !1;
          }),
          (t.sendPing = function () {
            return this.$1.sendAndReceive("comms", "sendPing");
          }),
          (t.startHandlingRequests = function () {
            return (
              (this.$5 = !0),
              this.$1.sendAndReceive("comms", "startHandlingRequests", void 0)
            );
          }),
          (t.setSocket = function (t) {
            throw r("err")("WAWebCommsWorkerProxy.setSocket is not supported");
          }),
          (t.addAckHandler = function (t) {
            throw r("err")(
              "WAWebCommsWorkerProxy.addAckHandler is not supported",
            );
          }),
          (t.removeAckHandler = function (t) {
            throw r("err")(
              "WAWebCommsWorkerProxy.removeAckHandler is not supported",
            );
          }),
          e
        );
      })(),
      d = null,
      m = null;
    function p(e, t) {
      if (m == null)
        throw r("err")("[WAWebCommsWorkerProxy] comms startup args are null");
      S(e, m, t);
      var n = new c(e);
      return (
        n.setUnifiedSessionId(
          o("WAWebCommsUnifiedSessionId").getCommsUnifiedSessionId(),
        ),
        o("WAWebCommsUnifiedSessionId").setCommsUnifiedSessionIdListener(
          function (e) {
            return n.setUnifiedSessionId(e);
          },
        ),
        (d = n),
        o("WAWebCommsWorkerReady").setCommsWorkerReady(!0),
        n
      );
    }
    function _() {
      var t = d;
      t == null ||
        m == null ||
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[comms] rebuilding comms in restarted backend worker",
            ])),
        ),
        t.rebuildInRestartedWorker(m),
        o("WAWebCommsConnection").countCommsRebuild());
    }
    var f = 0,
      g = new Map();
    function h(e) {
      var t = ++f;
      return (g.set(t, e), t);
    }
    function y(e) {
      g.delete(e);
    }
    function C(e) {
      var t = e.frameQueueNotificationId,
        n = g.get(t);
      g.delete(t);
      try {
        n == null || n();
      } catch (e) {
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "Failed to report a queued worker frame",
            ])),
        );
      }
    }
    function b(e, t) {
      var n;
      (n = d) == null || n.updateSocketState(e, t);
    }
    function v(e) {
      m = e;
    }
    function S(e, t, n) {
      e.fireAndForget(
        "comms",
        "createComms",
        babelHelpers.extends({}, t, {
          openSocket: n,
          postedAt: o("WAWebLoginTimings").crossRealmNow(),
          routingInfo: R(),
          workerGeneration: o(
            "WAWebCommsWorkerReady",
          ).getCommsWorkerGeneration(),
        }),
      );
    }
    function R() {
      try {
        return o("WAWebUserPrefsMultiDevice").getRoutingInfo();
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[comms] reading the routing token for createComms failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("comms-create-routing-info-read-failed"),
          null
        );
      }
    }
    ((l.createCommsWorkerProxy = p),
      (l.rebuildCommsInRestartedWorker = _),
      (l.registerStanzaFrameQueued = h),
      (l.forgetStanzaFrameQueued = y),
      (l.notifyStanzaFrameQueued = C),
      (l.updateCommsProxySocketState = b),
      (l.setStartCommsArgs = v));
  },
  98,
);
