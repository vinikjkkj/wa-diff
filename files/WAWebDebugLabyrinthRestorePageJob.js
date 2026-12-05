__d(
  "WAWebDebugLabyrinthRestorePageJob",
  [
    "WABase64",
    "WAResultOrError",
    "WAWebDebugLabyrinthRestorePageJobQuery.graphql",
    "WAWebDebugLabyrinthRestoreResponse",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebRelayClient",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 20,
      u =
        e !== void 0
          ? e
          : (e = n("WAWebDebugLabyrinthRestorePageJobQuery.graphql")),
      c = { epochEdges: [], messages: [], nextCursor: null };
    async function d(e) {
      var t = {
          after: e.after,
          device_id: e.ebDeviceId,
          locally_available_epoch_ids: [e.locallyAvailableEpochId],
          message_count: s,
          partial_thread_id: o("WABase64").encodeB64(e.partialThreadId),
        },
        n,
        a;
      try {
        a = await o("WAWebRelayClient").fetchQuery(u, t, {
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
          ? o("WAResultOrError").makeResult(c)
          : o("WAResultOrError").makeError({
              error: r("getErrorSafe")(e),
              kind: "network-error",
            });
      }
      var i = n;
      return a == null || i == null
        ? o("WAResultOrError").makeError({ kind: "empty-response" })
        : m(a, i);
    }
    function m(e, t) {
      var n = e.get_WAMessagingViewerThreadByORF;
      if (n == null) return o("WAResultOrError").makeResult(c);
      var r = n.messages;
      if (r == null)
        return o("WAResultOrError").makeError({
          field: "messages",
          kind: "missing-page-field",
        });
      var a = r.page_info;
      if (a == null)
        return o("WAResultOrError").makeError({
          field: "pageInfo",
          kind: "missing-page-field",
        });
      var i = a.end_cursor,
        l = a.has_next_page;
      if (l == null)
        return o("WAResultOrError").makeError({
          field: "hasNextPage",
          kind: "missing-page-field",
        });
      if (l === !0 && i == null)
        return o("WAResultOrError").makeError({
          field: "endCursor",
          kind: "missing-page-field",
        });
      var s = [];
      for (var u of r.edges.entries()) {
        var d = u[0],
          m = u[1],
          p = o(
            "WAWebDebugLabyrinthRestoreResponse",
          ).readLabyrinthRestoreMessage(t, m.node, d);
        if (!p.success) return p;
        s.push(p.value);
      }
      return o("WAResultOrError").makeResult({
        epochEdges: r.epoch_derivation_set.map(function (e) {
          return o("WAWebDebugLabyrinthRestoreResponse").readLabyrinthEpochEdge(
            t,
            e,
          );
        }),
        messages: s,
        nextCursor:
          l && i != null
            ? o("WAWebLabyrinthOpaqueTypes").makeRestoreCursor(i)
            : null,
      });
    }
    l.fetchLabyrinthRestorePage = d;
  },
  98,
);
