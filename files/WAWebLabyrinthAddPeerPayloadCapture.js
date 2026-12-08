__d(
  "WAWebLabyrinthAddPeerPayloadCapture",
  [
    "WABase64",
    "WATimeUtils",
    "WAWebLabyrinthAddPeerPlatformCounters",
    "WAWebLabyrinthFailureLogger",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebLabyrinthPendingAddPeerPayload",
    "WAWebODS",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 59,
      s = 4096;
    async function u(e, t, n) {
      n === void 0 && (n = Date.now());
      var r = o("WATimeUtils").castToMillisTime(n);
      await o("WAWebLabyrinthPendingAddPeerPayload").holdAddPeerPayload(
        c(e, t, r),
      );
    }
    function c(t, n, a) {
      try {
        if (
          (o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep(
            "pairing.received",
          ),
          n.byteLength < e)
        )
          return (
            r("WAWebODS").incr("web.app.labyrinth_add_peer.pairing.undersized"),
            null
          );
        if (n.byteLength > s)
          return (
            r("WAWebODS").incr("web.app.labyrinth_add_peer.pairing.oversized"),
            null
          );
        var i = {
          advSecret: o("WAWebLabyrinthOpaqueTypes").makeAdvSecret(
            o("WABase64").decodeB64(t),
          ),
          capturedAt: a,
          sealedPayload: o(
            "WAWebLabyrinthOpaqueTypes",
          ).makeSealedAddPeerDevicePayload(d(n)),
        };
        return (
          o("WAWebLabyrinthAddPeerPlatformCounters").countAddPeerStep(
            "pairing.captured",
          ),
          i
        );
      } catch (e) {
        return (
          o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix(
              "[labyrinth-companion-onboarding] capturing the pairing payload failed",
            ),
          r("WAWebODS").incr("web.app.labyrinth_add_peer.pairing.error"),
          null
        );
      }
    }
    function d(e) {
      return e instanceof ArrayBuffer ? e.slice(0) : e.slice().buffer;
    }
    l.captureAddPeerPayload = u;
  },
  98,
);
