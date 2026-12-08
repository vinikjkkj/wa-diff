__d(
  "WAWebFetchLabyrinthEpochChainJob",
  [
    "WAResultOrError",
    "WAWebFetchLabyrinthEpochChainJobQuery.graphql",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebRelayClient",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("WAWebFetchLabyrinthEpochChainJobQuery.graphql"));
    async function u(e) {
      var t;
      e === void 0 && (e = { includeViewerId: !1 });
      var n;
      try {
        n = await o("WAWebRelayClient").fetchQuery(
          s,
          { includeViewerId: e.includeViewerId },
          {
            environmentType: "whatsapp_web",
            fetchPolicy: "network-only",
            networkCacheConfig: { force: !0 },
          },
        );
      } catch (e) {
        return o("WAResultOrError").makeError({
          error: r("getErrorSafe")(e),
          kind: "network-error",
        });
      }
      if (n == null)
        return o("WAResultOrError").makeError({ kind: "empty-response" });
      var a = n.wa_labyrinth_fetch_epoch_chain;
      if (a == null)
        return o("WAResultOrError").makeError({ kind: "unexpected-response" });
      var i = a.__typename;
      if (i === "WALabyrinthFetchEpochChainError")
        return o("WAResultOrError").makeError({
          errorCode: a.error_code,
          kind: "server-rejection",
          message: a.message,
        });
      if (i !== "WALabyrinthFetchEpochChainData" || a.backup_id == null)
        return o("WAResultOrError").makeError({ kind: "unexpected-response" });
      var l = a.active_epoch_id,
        u = a.backup_id,
        c = (t = n.viewer) == null ? void 0 : t.int_viewer_id;
      return o("WAResultOrError").makeResult(
        babelHelpers.extends(
          {
            backupId: o("WAWebLabyrinthOpaqueTypes").makeBackupId(u),
            activeEpochId:
              l == null ? null : o("WAWebLabyrinthOpaqueTypes").makeEpochId(l),
          },
          c != null && /^[1-9][0-9]*$/.test(c)
            ? { viewerId: o("WAWebLabyrinthOpaqueTypes").makeUserId(c) }
            : {},
        ),
      );
    }
    l.fetchLabyrinthEpochChain = u;
  },
  98,
);
