__d(
  "WAWebVoipBootLoginHold",
  [
    "WAWebBackendEventBus",
    "WAWebCommsGating",
    "WAWebSocketConstants",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        r("justknobx")._("5517") &&
        o("WAWebCommsGating").isCommsInWorker() &&
        o("WAWebBackendEventBus").BackendEventBus.socketState !==
          o("WAWebSocketConstants").SOCKET_STATE.CONNECTED
      );
    }
    l.isVoipBootHeldUntilLogin = e;
  },
  98,
);
