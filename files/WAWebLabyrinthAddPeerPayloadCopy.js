__d(
  "WAWebLabyrinthAddPeerPayloadCopy",
  [
    "WAWebLabyrinthFailureLogger",
    "WAWebODS",
    "WAWebUserPrefsIndexedDBStorage",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "WALabyrinthPendingAddPeerPayload";
    function s() {
      r("gkx")("7031") ||
        o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(e) == null ||
        u();
    }
    async function u() {
      try {
        return (
          await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(e),
          !0
        );
      } catch (e) {
        return (
          o("WAWebLabyrinthFailureLogger")
            .labyrinthFailureLogger(e)
            .mustfix(
              "[labyrinth-companion-onboarding] deleting the pairing payload copy failed",
            ),
          r("WAWebODS").incr(
            "web.app.labyrinth_add_peer.pairing.copy_delete_failed",
          ),
          !1
        );
      }
    }
    ((l.ADD_PEER_PAYLOAD_COPY_KEY = e),
      (l.deleteAddPeerPayloadCopyWhileOnboardingOff = s),
      (l.deleteAddPeerPayloadCopy = u));
  },
  98,
);
