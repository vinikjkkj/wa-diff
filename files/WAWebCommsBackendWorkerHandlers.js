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
    "WAWebCommsUnifiedSessionId",
    "WAWebLoginTimings",
    "WAWebNoop",
    "WAWebPageLoadLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["openSocket", "postedAt", "routingInfo"],
      s;
    function u(e, t) {
      var n = function (n) {
        n instanceof o("WAErrors").Disconnected ||
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[comms][worker] route ",
                  " failed",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("comms-worker-handler-error");
      };
      return function () {
        var e;
        try {
          e = t.apply(void 0, arguments);
        } catch (e) {
          throw (n(e), e);
        }
        return e instanceof Promise
          ? e.catch(function (e) {
              throw (n(e), e);
            })
          : e;
      };
    }
    function c(t, n) {
      var a = n.abPropsReady,
        i = n.commsReady,
        l = n.storageReady,
        s = Promise.all([i, a.promise.catch(r("WAWebNoop"))]).then(
          r("WAWebNoop"),
        ),
        c = o("WAWebCommsConfigWorker").createGetCommsConfigWorker(t, l),
        d = function (t) {
          return Promise.resolve(t);
        },
        m = new Map(),
        p = function () {
          return o("WAComms").singletonOrThrowIfUninitialized(
            "comms-worker-proxy",
          );
        };
      return {
        sendIq: u("sendIq", async function (e) {
          var t = e.abortToken,
            n = e.attachToSocket,
            r = e.iq,
            a = e.timeoutSeconds,
            i = e.type;
          await s;
          var l = await o("WAWap").decodeStanza(r, d),
            u = new AbortController();
          m.set(t, u);
          try {
            var c = await p().sendIq({
                attachToSocket: n,
                iq: l,
                signal: u.signal,
                timeoutSeconds: a,
                type: i,
              }),
              _ = o("WAWap").encodeStanza(c);
            return o("WATransferableResult").withTransferables(_, [_.buffer]);
          } finally {
            m.delete(t);
          }
        }),
        abortSendIq: u("abortSendIq", async function (e) {
          var t,
            n = e.abortToken;
          (await s, (t = m.get(n)) == null || t.abort());
        }),
        callStanza: u("callStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await s;
          var r = await o("WAWap").decodeStanza(n, d);
          await p().callStanza(r, t);
        }),
        castStanza: u("castStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await s;
          var r = await o("WAWap").decodeStanza(n, d);
          return p().castStanzaIfConnected(r, t);
        }),
        sendPing: u("sendPing", async function () {
          return (await s, p().sendPing());
        }),
        waitForNetworkHealth: u("waitForNetworkHealth", async function () {
          return (await s, p().waitForNetworkHealth());
        }),
        startHandlingRequests: u("startHandlingRequests", async function () {
          return (await s, p().startHandlingRequests());
        }),
        socketLoopIteration: u("socketLoopIteration", async function () {
          return (await s, p().socketLoopIteration());
        }),
        trySoftCloseSocket: u("trySoftCloseSocket", async function (e) {
          var t = e.reason;
          return (await s, p().trySoftCloseSocket(t));
        }),
        stopComms: u("stopComms", async function (e) {
          var t = e.reason;
          return (await s, p().stopComms(t));
        }),
        closeSocket: u("closeSocket", async function (e) {
          var t = e.reason;
          return (await s, p().closeSocket(t));
        }),
        closeSocketInDebugMode: u("closeSocketInDebugMode", async function () {
          return (await s, p().closeSocketInDebugMode());
        }),
        closeSocketAndPreventRetry: u(
          "closeSocketAndPreventRetry",
          async function (e) {
            var t = e.reason;
            return (await s, p().closeSocketAndPreventRetry(t));
          },
        ),
        closeSocketAndPause: u("closeSocketAndPause", async function (e) {
          var t = e.reason;
          return (await s, p().closeSocketAndPause(t));
        }),
        closeSocketAndResume: u("closeSocketAndResume", async function (e) {
          var t = e.reason;
          return (await s, p().closeSocketAndResume(t));
        }),
        openSocketLoop: u("openSocketLoop", async function () {
          return (await s, p().openSocketLoop());
        }),
        maybeResetSocketLoop: u("maybeResetSocketLoop", async function () {
          return (await s, p().maybeResetSocketLoop());
        }),
        forceResetSocketLoop: u("forceResetSocketLoop", async function () {
          return (await s, p().forceResetSocketLoop());
        }),
        forceAbortSocketConnection: u(
          "forceAbortSocketConnection",
          async function () {
            return (await s, p().forceAbortSocketConnection());
          },
        ),
        onStreamErrorReceived: u("onStreamErrorReceived", async function () {
          return (await s, p().onStreamErrorReceived());
        }),
        cancelDeadSocketTimer: u("cancelDeadSocketTimer", async function () {
          return (await s, p().cancelDeadSocketTimer());
        }),
        deprecatedSendStanzaAndReturnAck: u(
          "deprecatedSendStanzaAndReturnAck",
          async function (e) {
            var t = e.currentSocketDeadlineMs,
              n = e.expectedAck,
              r = e.stanza;
            await s;
            var a = await o("WAWap").decodeStanza(r, d),
              i = await o(
                "WADeprecatedSendIq",
              ).deprecatedSendStanzaAndReturnAck(a, n, t),
              l = o("WAWap").encodeStanza(i);
            return o("WATransferableResult").withTransferables(l, [l.buffer]);
          },
        ),
        createComms: u("createComms", async function (n) {
          var r = n.openSocket,
            i = n.postedAt,
            l = n.routingInfo,
            u = babelHelpers.objectWithoutPropertiesLoose(n, e),
            m = o("WAWebLoginTimings").annotateCreateCommsReceived(
              i,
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
            o("WAWebLoginTimings").annotateCommsGatePassed(m));
          var p = c(u, l);
          o("WAComms").startComms(
            async function (e, n, r, a) {
              var i = a != null ? a : o("WAWap").encodeStanzaWithoutHeader(e),
                l = await t.sendAndReceive(
                  "mainthread_comms",
                  "handleStanza",
                  { stanza: i, socketId: n, size: r },
                  !0,
                  void 0,
                  void 0,
                  [i.buffer],
                );
              return l instanceof Uint8Array
                ? o("WAWap").decodeStanza(l, d)
                : l;
            },
            p,
            function (e) {
              return Promise.resolve(o("WAGzip").inflate(e));
            },
            r,
          );
        }),
        setUnifiedSessionId: u("setUnifiedSessionId", function (e) {
          var t = e.unifiedSessionId;
          (o("WAWebCommsUnifiedSessionId").setCommsUnifiedSessionId(t),
            o("WAWebBackendWorkerRegistrationState").isRegistered() &&
              o("WAComms").isSocketConnected() &&
              o("WAWebCommsConfigBase").shareUnifiedSessionId());
        }),
      };
    }
    l.createCommsWorkerHandlers = c;
  },
  98,
);
