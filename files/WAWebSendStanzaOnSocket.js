__d(
  "WAWebSendStanzaOnSocket",
  [
    "WADeprecatedSendIq",
    "WALogger",
    "WAWap",
    "WAWebBackendWorkerClient",
    "WAWebCommsGating",
    "WAWebCommsWorkerProxy",
    "WAWebCommsWorkerReady",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t = e.expectedAck,
        n = e.onFrameQueued,
        r = e.shouldSend,
        a = e.socketId,
        i = e.stanza,
        l = e.workerGeneration;
      return o("WAWebCommsGating").isCommsInWorker()
        ? u(i, t, a, l, r, n)
        : r()
          ? o("WADeprecatedSendIq").sendStanzaOnSocketAndReturnAck(i, t, a, {
              onFrameQueued: n,
            })
          : Promise.resolve(null);
    }
    async function u(t, n, r, a, i, l) {
      if (!o("WAWebCommsWorkerReady").isCommsWorkerReady()) return null;
      var s = await o("WAWebBackendWorkerClient").getBackendWorkerBridge();
      if (
        !o("WAWebCommsWorkerReady").isCommsWorkerReady() ||
        o("WAWebCommsWorkerReady").getCommsWorkerGeneration() !== a ||
        !s.hasHandlerForNamespace("comms")
      )
        return null;
      var u;
      try {
        u = o("WAWap").encodeStanza(t);
      } catch (t) {
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Failed to encode a socket-scoped worker send",
              ])),
          ),
          null
        );
      }
      if (!i()) return null;
      var c = o("WAWebCommsWorkerProxy").registerStanzaFrameQueued(l);
      try {
        var d = await s.sendAndReceive(
          "comms",
          "sendStanzaOnSocketAndReturnAck",
          {
            stanza: u,
            expectedAck: n,
            socketId: r,
            frameQueueNotificationId: c,
          },
          void 0,
          void 0,
          void 0,
          [u.buffer],
        );
        return d == null
          ? null
          : o("WAWap").decodeStanza(d, function (e) {
              return Promise.resolve(e);
            });
      } finally {
        o("WAWebCommsWorkerProxy").forgetStanzaFrameQueued(c);
      }
    }
    ((l.sendStanzaOnSocket = s), (l.sendStanzaOnWorkerSocket = u));
  },
  98,
);
