__d(
  "WAWebDeprecatedSendIqWorkerProxy",
  ["WAErrors", "WAWap", "WAWebBackendWorkerClient", "WAWebCommsWorkerReady"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n, r) {
      if (r == null) await o("WAWebCommsWorkerReady").waitForCommsWorker();
      else if (!o("WAWebCommsWorkerReady").isCommsWorkerReady())
        throw new (o("WAErrors").Disconnected)();
      var a = await o("WAWebBackendWorkerClient").getBackendWorkerBridge(),
        i = async function () {
          var n = o("WAWap").encodeStanza(e),
            i = await a.sendAndReceive(
              "comms",
              "deprecatedSendStanzaAndReturnAck",
              babelHelpers.extends(
                { stanza: n, expectedAck: t },
                r != null ? { currentSocketDeadlineMs: r } : {},
              ),
              void 0,
              void 0,
              void 0,
              [n.buffer],
            );
          return o("WAWap").decodeStanza(i, function (e) {
            return Promise.resolve(e);
          });
        };
      return n == null ? i() : n(i);
    }
    l.deprecatedSendStanzaAndReturnAck = e;
  },
  98,
);
