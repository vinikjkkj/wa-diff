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
    "WAWebPageLoadLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["openSocket", "routingInfo"],
      s,
      u;
    function c(e, t) {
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
    function d(t, n) {
      var r = n.commsReady,
        a = n.storageReady,
        i = o("WAWebCommsConfigWorker").createGetCommsConfigWorker(t, a),
        l = function (t) {
          return Promise.resolve(t);
        },
        s = new Map(),
        d = function () {
          return o("WAComms").singletonOrThrowIfUninitialized(
            "comms-worker-proxy",
          );
        };
      return {
        sendIq: c("sendIq", async function (e) {
          var t = e.abortToken,
            n = e.attachToSocket,
            a = e.iq,
            i = e.timeoutSeconds,
            u = e.type;
          await r;
          var c = await o("WAWap").decodeStanza(a, l),
            m = new AbortController();
          s.set(t, m);
          try {
            var p = await d().sendIq({
                attachToSocket: n,
                iq: c,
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
        abortSendIq: c("abortSendIq", async function (e) {
          var t,
            n = e.abortToken;
          (await r, (t = s.get(n)) == null || t.abort());
        }),
        callStanza: c("callStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await r;
          var a = await o("WAWap").decodeStanza(n, l);
          await d().callStanza(a, t);
        }),
        castStanza: c("castStanza", async function (e) {
          var t = e.flags,
            n = e.stanza;
          await r;
          var a = await o("WAWap").decodeStanza(n, l),
            i = d();
          if (!i.isSocketConnected()) {
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Comms has no open socket",
                ])),
            );
            return;
          }
          i.castStanza(a, t);
        }),
        sendPing: c("sendPing", async function () {
          return (await r, d().sendPing());
        }),
        waitForNetworkHealth: c("waitForNetworkHealth", async function () {
          return (await r, d().waitForNetworkHealth());
        }),
        startHandlingRequests: c("startHandlingRequests", async function () {
          return (await r, d().startHandlingRequests());
        }),
        socketLoopIteration: c("socketLoopIteration", async function () {
          return (await r, d().socketLoopIteration());
        }),
        trySoftCloseSocket: c("trySoftCloseSocket", async function (e) {
          var t = e.reason;
          return (await r, d().trySoftCloseSocket(t));
        }),
        stopComms: c("stopComms", async function (e) {
          var t = e.reason;
          return (await r, d().stopComms(t));
        }),
        closeSocket: c("closeSocket", async function (e) {
          var t = e.reason;
          return (await r, d().closeSocket(t));
        }),
        closeSocketInDebugMode: c("closeSocketInDebugMode", async function () {
          return (await r, d().closeSocketInDebugMode());
        }),
        closeSocketAndPreventRetry: c(
          "closeSocketAndPreventRetry",
          async function (e) {
            var t = e.reason;
            return (await r, d().closeSocketAndPreventRetry(t));
          },
        ),
        closeSocketAndPause: c("closeSocketAndPause", async function (e) {
          var t = e.reason;
          return (await r, d().closeSocketAndPause(t));
        }),
        closeSocketAndResume: c("closeSocketAndResume", async function (e) {
          var t = e.reason;
          return (await r, d().closeSocketAndResume(t));
        }),
        openSocketLoop: c("openSocketLoop", async function () {
          return (await r, d().openSocketLoop());
        }),
        maybeResetSocketLoop: c("maybeResetSocketLoop", async function () {
          return (await r, d().maybeResetSocketLoop());
        }),
        forceResetSocketLoop: c("forceResetSocketLoop", async function () {
          return (await r, d().forceResetSocketLoop());
        }),
        forceAbortSocketConnection: c(
          "forceAbortSocketConnection",
          async function () {
            return (await r, d().forceAbortSocketConnection());
          },
        ),
        onStreamErrorReceived: c("onStreamErrorReceived", async function () {
          return (await r, d().onStreamErrorReceived());
        }),
        cancelDeadSocketTimer: c("cancelDeadSocketTimer", async function () {
          return (await r, d().cancelDeadSocketTimer());
        }),
        deprecatedSendStanzaAndReturnAck: c(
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
        createComms: c("createComms", async function (n) {
          (o("WAWebBackendWorkerRegistrationState").markRegistered(),
            o("WAWebPageLoadLogging").startPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ),
            await r,
            o("WAWebPageLoadLogging").endPageLoadQplMeasure(
              "createCommsWaitForWorkerState",
            ));
          var a = n.openSocket,
            s = n.routingInfo,
            u = babelHelpers.objectWithoutPropertiesLoose(n, e),
            c = i(u, s);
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
            c,
            function (e) {
              return Promise.resolve(o("WAGzip").inflate(e));
            },
            a,
          );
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
