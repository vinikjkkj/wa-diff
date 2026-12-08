__d(
  "WAWebChatSortPacerReconnect",
  ["WAWebCmd"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      o("WAWebCmd").Cmd.on("offline_delivery_state_reset_from_bridge", e);
    }
    l.watchReconnectResumes = e;
  },
  98,
);
