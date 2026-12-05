__d(
  "WAWebDebugLabyrinthRestoreByOtidJob",
  [
    "WABase64",
    "WAResultOrError",
    "WAWebDebugLabyrinthRestoreByOtidJobQuery.graphql",
    "WAWebDebugLabyrinthRestoreResponse",
    "WAWebRelayClient",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebDebugLabyrinthRestoreByOtidJobQuery.graphql")),
      u = { epochEdges: [], messages: [] };
    async function c(e) {
      var t = {
          device_id: e.ebDeviceId,
          locally_available_epoch_ids: [e.locallyAvailableEpochId],
          offline_threading_ids: e.offlineThreadingIds,
          partial_thread_id: o("WABase64").encodeB64(e.partialThreadId),
        },
        n,
        a;
      try {
        a = await o("WAWebRelayClient").fetchQuery(s, t, {
          environment: e.environment,
          environmentType: "whatsapp_web",
          fetchPolicy: "network-only",
          getInlineDataReader: function (t) {
            n = t;
          },
          networkCacheConfig: { force: !0 },
        });
      } catch (e) {
        return o(
          "WAWebDebugLabyrinthRestoreResponse",
        ).isLabyrinthThreadNotFoundError(e)
          ? o("WAResultOrError").makeResult(u)
          : o("WAResultOrError").makeError({
              error: r("getErrorSafe")(e),
              kind: "network-error",
            });
      }
      var i = n;
      return a == null || i == null
        ? o("WAResultOrError").makeError({ kind: "empty-response" })
        : d(a, i);
    }
    function d(e, t) {
      var n = e.get_WAMessagingViewerThreadByORF;
      if (n == null) return o("WAResultOrError").makeResult(u);
      var r = n.messages_by_offline_threading_ids;
      if (r == null)
        return o("WAResultOrError").makeError({ kind: "not-labyrinth-thread" });
      var a = [];
      for (var i of r.messages.entries()) {
        var l = i[0],
          s = i[1],
          c = o(
            "WAWebDebugLabyrinthRestoreResponse",
          ).readLabyrinthRestoreMessage(t, s, l);
        if (!c.success) return c;
        a.push(c.value);
      }
      return o("WAResultOrError").makeResult({
        epochEdges: r.epoch_derivation_set.map(function (e) {
          return o("WAWebDebugLabyrinthRestoreResponse").readLabyrinthEpochEdge(
            t,
            e,
          );
        }),
        messages: a,
      });
    }
    l.fetchLabyrinthMessagesByOtid = c;
  },
  98,
);
