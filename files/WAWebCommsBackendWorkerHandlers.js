__d(
  "WAWebCommsBackendWorkerHandlers",
  [
    "WAComms",
    "WADeprecatedSendIq",
    "WAErrors",
    "WAGzip",
    "WALogger",
    "WATransferableResult",
    "WAWap",
    "WAWebBackendWorkerRegistrationState",
    "WAWebCommsConfigBase",
    "WAWebCommsConfigWorker",
    "WAWebCommsFirstLoginPayload",
    "WAWebCommsUnifiedSessionId",
    "WAWebLoginTimings",
    "WAWebNoop",
    "WAWebPageLoadLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "firstLoginPayloadPushed",
        "openSocket",
        "postedAt",
        "routingInfo",
        "workerGeneration",
      ],
      s;
    function u(e, t) {
      t instanceof o("WAErrors").Disconnected ||
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[comms][worker] route ",
                " failed",
              ])),
            e,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("comms-worker-handler-error");
    }
    function c(e, t) {
      return function () {
        var n;
        try {
          n = t.apply(void 0, arguments);
        } catch (t) {
          throw (u(e, t), t);
        }
        return n instanceof Promise
          ? n.catch(function (t) {
              throw (u(e, t), t);
            })
          : n;
      };
    }
    function d(t, n) {
      var a = n.abPropsReady,
        i = n.commsReady,
        l = n.storageReady,
        s = Promise.all([i, a.promise.catch(r("WAWebNoop"))]).then(
          r("WAWebNoop"),
        ),
        d = o("WAWebCommsConfigWorker").createGetCommsConfigWorker(t, l),
        m = function (t) {
          return Promise.resolve(t);
        },
        p = new Map(),
        _ = function () {
          return o("WAComms").singletonOrThrowIfUninitialized(
            "comms-worker-proxy",
          );
        };
      return {
        sendIq: c("sendIq", async function (e) {
          var t = e.abortToken,
            n = e.attachToSocket,
            r = e.iq,
            a = e.timeoutSeconds,
            i = e.type;
          await s;
          var l = await o("WAWap").decodeStanza(r, m),
            u = new AbortController();
          p.set(t, u);
          try {
            var c = await _().sendIq({
                attachToSocket: n,
                iq: l,
                signal: u.signal,
                timeoutSeconds: a,
                type: i,
              }),
              d = o("WAWap").encodeStanza(c);
            return o("WATransferableResult").withTransferables(d, [d.buffer]);
          } finally {
            p.delete(t);
          }
        }),
        abortSendIq: c("abortSendIq", async function (e) {
          var t,
            n = e.abortToken;
          (await s, (t = p.get(n)) == null || t.abort());
        }),
        callStanza: c("callStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await s;
          var r = await o("WAWap").decodeStanza(n, m);
          await _().callStanza(r, t);
        }),
        castStanza: c("castStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await s;
          var r = await o("WAWap").decodeStanza(n, m);
          return _().castStanzaIfConnected(r, t);
        }),
        sendPing: c("sendPing", async function () {
          return (await s, _().sendPing());
        }),
        waitForNetworkHealth: c("waitForNetworkHealth", async function () {
          return (await s, _().waitForNetworkHealth());
        }),
        startHandlingRequests: c("startHandlingRequests", async function () {
          return (await s, _().startHandlingRequests());
        }),
        socketLoopIteration: c("socketLoopIteration", async function () {
          return (await s, _().socketLoopIteration());
        }),
        trySoftCloseSocket: c("trySoftCloseSocket", async function (e) {
          var t = e.reason;
          return (await s, _().trySoftCloseSocket(t));
        }),
        stopComms: c("stopComms", async function (e) {
          var t = e.reason;
          return (await s, _().stopComms(t));
        }),
        closeSocket: c("closeSocket", async function (e) {
          var t = e.reason;
          return (await s, _().closeSocket(t));
        }),
        closeSocketInDebugMode: c("closeSocketInDebugMode", async function () {
          return (await s, _().closeSocketInDebugMode());
        }),
        closeSocketAndPreventRetry: c(
          "closeSocketAndPreventRetry",
          async function (e) {
            var t = e.reason;
            return (await s, _().closeSocketAndPreventRetry(t));
          },
        ),
        closeSocketAndPause: c("closeSocketAndPause", async function (e) {
          var t = e.reason;
          return (await s, _().closeSocketAndPause(t));
        }),
        closeSocketAndResume: c("closeSocketAndResume", async function (e) {
          var t = e.reason;
          return (await s, _().closeSocketAndResume(t));
        }),
        openSocketLoop: c("openSocketLoop", async function () {
          return (await s, _().openSocketLoop());
        }),
        maybeResetSocketLoop: c("maybeResetSocketLoop", async function () {
          return (await s, _().maybeResetSocketLoop());
        }),
        forceResetSocketLoop: c("forceResetSocketLoop", async function () {
          return (await s, _().forceResetSocketLoop());
        }),
        forceAbortSocketConnection: c(
          "forceAbortSocketConnection",
          async function () {
            return (await s, _().forceAbortSocketConnection());
          },
        ),
        onStreamErrorReceived: c("onStreamErrorReceived", async function () {
          return (await s, _().onStreamErrorReceived());
        }),
        cancelDeadSocketTimer: c("cancelDeadSocketTimer", async function () {
          return (await s, _().cancelDeadSocketTimer());
        }),
        deprecatedSendStanzaAndReturnAck: c(
          "deprecatedSendStanzaAndReturnAck",
          async function (e) {
            var t = e.currentSocketDeadlineMs,
              n = e.expectedAck,
              r = e.stanza;
            await s;
            var a = await o("WAWap").decodeStanza(r, m),
              i = await o(
                "WADeprecatedSendIq",
              ).deprecatedSendStanzaAndReturnAck(a, n, t),
              l = o("WAWap").encodeStanza(i);
            return o("WATransferableResult").withTransferables(l, [l.buffer]);
          },
        ),
        sendStanzaOnSocketAndReturnAck: c(
          "sendStanzaOnSocketAndReturnAck",
          async function (e) {
            var n = e.expectedAck,
              r = e.frameQueueNotificationId,
              a = e.socketId,
              i = e.stanza,
              l;
            try {
              (await s, (l = await o("WAWap").decodeStanza(i, m)));
            } catch (e) {
              return (u("sendStanzaOnSocketAndReturnAck", e), null);
            }
            var c = await o(
              "WADeprecatedSendIq",
            ).sendStanzaOnSocketAndReturnAck(l, n, a, {
              onFrameQueued: function () {
                return t.fireAndForget(
                  "mainthread_comms",
                  "onStanzaFrameQueued",
                  { frameQueueNotificationId: r },
                );
              },
            });
            if (c == null) return null;
            var d = o("WAWap").encodeStanza(c);
            return o("WATransferableResult").withTransferables(d, [d.buffer]);
          },
        ),
        createComms: c("createComms", async function (n) {
          var r = n.firstLoginPayloadPushed,
            i = n.openSocket,
            l = n.postedAt,
            u = n.routingInfo,
            c = n.workerGeneration,
            p = babelHelpers.objectWithoutPropertiesLoose(n, e);
          r === !0 &&
            o("WAWebCommsFirstLoginPayload").expectFirstLoginPayload();
          var _ = o("WAWebLoginTimings").annotateCreateCommsReceived(
            l,
            a.resolveWasCalled(),
          );
          (o("WAWebBackendWorkerRegistrationState").markRegistered(),
            o("WAWebPageLoadLogging").startPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ),
            await s,
            o("WAWebPageLoadLogging").endPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ),
            o("WAWebLoginTimings").annotateCommsGatePassed(_));
          var f = d(p, u);
          o("WAComms").startComms(
            async function (e, n, r, a) {
              var i = a != null ? a : o("WAWap").encodeStanzaWithoutHeader(e),
                l = await t.sendAndReceive(
                  "mainthread_comms",
                  "handleStanza",
                  { stanza: i, socketId: n, size: r, workerGeneration: c },
                  !0,
                  void 0,
                  void 0,
                  [i.buffer],
                );
              return l instanceof Uint8Array
                ? o("WAWap").decodeStanza(l, m)
                : l;
            },
            f,
            function (e) {
              return Promise.resolve(o("WAGzip").inflate(e));
            },
            i,
          );
        }),
        pushFirstLoginPayload: c("pushFirstLoginPayload", function (e) {
          var t = e.firstLoginPayload;
          o("WAWebCommsFirstLoginPayload").deliverFirstLoginPayload(t);
        }),
        setUnifiedSessionId: c("setUnifiedSessionId", function (e) {
          var t = e.unifiedSessionId;
          (o("WAWebCommsUnifiedSessionId").setCommsUnifiedSessionId(t),
            o("WAWebBackendWorkerRegistrationState").isRegistered() &&
              o("WAComms").isSocketConnected() &&
              o("WAWebCommsConfigBase").shareUnifiedSessionId());
        }),
      };
    }
    l.createCommsWorkerHandlers = d;
  },
  98,
);
