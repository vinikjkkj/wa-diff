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
      var r = n.commsReady,
        a = n.storageReady,
        i = o("WAWebCommsConfigWorker").createGetCommsConfigWorker(t, a),
        l = function (t) {
          return Promise.resolve(t);
        },
        s = new Map(),
        c = function () {
          return o("WAComms").singletonOrThrowIfUninitialized(
            "comms-worker-proxy",
          );
        };
      return {
        sendIq: u("sendIq", async function (e) {
          var t = e.abortToken,
            n = e.attachToSocket,
            a = e.iq,
            i = e.timeoutSeconds,
            u = e.type;
          await r;
          var d = await o("WAWap").decodeStanza(a, l),
            m = new AbortController();
          s.set(t, m);
          try {
            var p = await c().sendIq({
                attachToSocket: n,
                iq: d,
                signal: m.signal,
                timeoutSeconds: i,
                type: u,
              }),
              _ = o("WAWap").encodeStanza(p);
            return o("WATransferableResult").withTransferables(_, [_.buffer]);
          } finally {
            s.delete(t);
          }
        }),
        abortSendIq: u("abortSendIq", async function (e) {
          var t,
            n = e.abortToken;
          (await r, (t = s.get(n)) == null || t.abort());
        }),
        callStanza: u("callStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await r;
          var a = await o("WAWap").decodeStanza(n, l);
          await c().callStanza(a, t);
        }),
        castStanza: u("castStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await r;
          var a = await o("WAWap").decodeStanza(n, l);
          return c().castStanzaIfConnected(a, t);
        }),
        sendPing: u("sendPing", async function () {
          return (await r, c().sendPing());
        }),
        waitForNetworkHealth: u("waitForNetworkHealth", async function () {
          return (await r, c().waitForNetworkHealth());
        }),
        startHandlingRequests: u("startHandlingRequests", async function () {
          return (await r, c().startHandlingRequests());
        }),
        socketLoopIteration: u("socketLoopIteration", async function () {
          return (await r, c().socketLoopIteration());
        }),
        trySoftCloseSocket: u("trySoftCloseSocket", async function (e) {
          var t = e.reason;
          return (await r, c().trySoftCloseSocket(t));
        }),
        stopComms: u("stopComms", async function (e) {
          var t = e.reason;
          return (await r, c().stopComms(t));
        }),
        closeSocket: u("closeSocket", async function (e) {
          var t = e.reason;
          return (await r, c().closeSocket(t));
        }),
        closeSocketInDebugMode: u("closeSocketInDebugMode", async function () {
          return (await r, c().closeSocketInDebugMode());
        }),
        closeSocketAndPreventRetry: u(
          "closeSocketAndPreventRetry",
          async function (e) {
            var t = e.reason;
            return (await r, c().closeSocketAndPreventRetry(t));
          },
        ),
        closeSocketAndPause: u("closeSocketAndPause", async function (e) {
          var t = e.reason;
          return (await r, c().closeSocketAndPause(t));
        }),
        closeSocketAndResume: u("closeSocketAndResume", async function (e) {
          var t = e.reason;
          return (await r, c().closeSocketAndResume(t));
        }),
        openSocketLoop: u("openSocketLoop", async function () {
          return (await r, c().openSocketLoop());
        }),
        maybeResetSocketLoop: u("maybeResetSocketLoop", async function () {
          return (await r, c().maybeResetSocketLoop());
        }),
        forceResetSocketLoop: u("forceResetSocketLoop", async function () {
          return (await r, c().forceResetSocketLoop());
        }),
        forceAbortSocketConnection: u(
          "forceAbortSocketConnection",
          async function () {
            return (await r, c().forceAbortSocketConnection());
          },
        ),
        onStreamErrorReceived: u("onStreamErrorReceived", async function () {
          return (await r, c().onStreamErrorReceived());
        }),
        cancelDeadSocketTimer: u("cancelDeadSocketTimer", async function () {
          return (await r, c().cancelDeadSocketTimer());
        }),
        deprecatedSendStanzaAndReturnAck: u(
          "deprecatedSendStanzaAndReturnAck",
          async function (e) {
            var t = e.expectedAck,
              n = e.stanza;
            await r;
            var a = await o("WAWap").decodeStanza(n, l),
              i = await o(
                "WADeprecatedSendIq",
              ).deprecatedSendStanzaAndReturnAck(a, t),
              s = o("WAWap").encodeStanza(i);
            return o("WATransferableResult").withTransferables(s, [s.buffer]);
          },
        ),
        createComms: u("createComms", async function (n) {
          var a = n.openSocket,
            s = n.postedAt,
            u = n.routingInfo,
            c = babelHelpers.objectWithoutPropertiesLoose(n, e),
            d = o("WAWebLoginTimings").annotateCreateCommsReceived(s);
          (o("WAWebBackendWorkerRegistrationState").markRegistered(),
            o("WAWebPageLoadLogging").startPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ),
            await r,
            o("WAWebPageLoadLogging").endPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ),
            o("WAWebLoginTimings").annotateCommsGatePassed(d));
          var m = i(c, u);
          o("WAComms").startComms(
            async function (e, n, r, a) {
              var i = a != null ? a : o("WAWap").encodeStanzaWithoutHeader(e),
                s = await t.sendAndReceive(
                  "mainthread_comms",
                  "handleStanza",
                  { stanza: i, socketId: n, size: r },
                  !0,
                  void 0,
                  void 0,
                  [i.buffer],
                );
              return s instanceof Uint8Array
                ? o("WAWap").decodeStanza(s, l)
                : s;
            },
            m,
            function (e) {
              return Promise.resolve(o("WAGzip").inflate(e));
            },
            a,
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
