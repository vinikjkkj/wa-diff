__d(
  "WAWebUnpinPinsOverLimitJob",
  ["WAWebDBCRUDOperationsPinInChat", "WAWebOrchestratorNonPersistedJob"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob("unpinPinsOverLimit", async function () {
          var t = await o(
            "WAWebDBCRUDOperationsPinInChat",
          ).unpinPinsOverLimitInChat(e);
          return t.map(function (e) {
            return {
              parentMsgKey: e.parentMsgKey,
              msgKey: e.msgKey,
              senderTimestampMs: e.senderTimestampMs,
            };
          });
        })
        .waitUntilCompleted();
    }
    l.unpinPinsOverLimit = e;
  },
  98,
);
