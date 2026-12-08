__d(
  "WAWebDeprecatedSendIqWorkerProxy",
  ["WAWap", "WAWebBackendWorkerClient", "WAWebCommsWorkerReady"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      await o("WAWebCommsWorkerReady").waitForCommsWorker();
      var r = await o("WAWebBackendWorkerClient").getBackendWorkerBridge(),
        a = async function () {
          var n = o("WAWap").encodeStanza(e),
            a = await r.sendAndReceive(
              "comms",
              "deprecatedSendStanzaAndReturnAck",
              { stanza: n, expectedAck: t },
              void 0,
              void 0,
              void 0,
              [n.buffer],
            );
          return o("WAWap").decodeStanza(a, function (e) {
            return Promise.resolve(e);
          });
        };
      return n == null ? a() : n(a);
    }
    l.deprecatedSendStanzaAndReturnAck = e;
  },
  98,
);
