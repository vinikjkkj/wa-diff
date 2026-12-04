__d(
  "WAWebOfflineBatchRequest",
  ["WAComms", "WASmaxOfflineBatchRPC"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o("WAComms").getComms();
      return t == null
        ? !1
        : t.castStanzaIfConnected(
            o("WASmaxOfflineBatchRPC").makeBatchRequest(e),
          );
    }
    l.sendBatchRequestIfConnected = e;
  },
  98,
);
