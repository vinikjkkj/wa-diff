__d(
  "WAWebLabyrinthRestoreByOtidController",
  [
    "WAResultOrError",
    "WATimeUtils",
    "WAWebDebugLabyrinthRestoreByOtidJob",
    "WAWebLabyrinthDecryptThread",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebLabyrinthOwnerAccountId",
    "WAWebLabyrinthRestoreThreadController",
    "WAWebLabyrinthWasmOrfThreadId",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = o("WAWebLabyrinthOpaqueTypes").makeThreadId(e);
      if (n.length === 0)
        return o("WAResultOrError").makeError({ kind: "empty-thread-id" });
      var r = await o(
        "WAWebLabyrinthRestoreThreadController",
      ).loadLabyrinthStateForRestore();
      if (!r.success) return r;
      var a = r.value,
        i = a.ownerAccountId,
        l = a.state,
        u = await o("WAWebLabyrinthWasmOrfThreadId").labyrinthOrfThreadIdWasm({
          orfClientState: l.orfClientState,
          threadId: n,
        });
      if (!u.success)
        return o("WAResultOrError").makeError({
          error: u.error,
          kind: "orf-thread-id-error",
        });
      if (!o("WAWebLabyrinthOwnerAccountId").isCurrentAccount(i))
        return o("WAResultOrError").makeError({
          kind: "local-account-changed",
        });
      var c = await o(
        "WAWebDebugLabyrinthRestoreByOtidJob",
      ).fetchLabyrinthMessagesByOtid({
        ebDeviceId: l.ebDeviceId,
        locallyAvailableEpochId: l.currentEpoch.serverEpochId,
        offlineThreadingIds: t,
        partialThreadId: u.value,
      });
      if (!c.success)
        return o("WAResultOrError").makeError({
          error: c.error,
          kind: "fetch-messages-error",
        });
      if (!o("WAWebLabyrinthOwnerAccountId").isCurrentAccount(i))
        return o("WAResultOrError").makeError({
          kind: "local-account-changed",
        });
      var d = await o(
        "WAWebLabyrinthDecryptThread",
      ).decryptLabyrinthEncryptedThread(
        o("WAWebLabyrinthRestoreThreadController").getLabyrinthDecryptKeys(l),
        babelHelpers.extends({}, c.value, { plainChatJid: n }),
        function () {
          return o("WAWebLabyrinthOwnerAccountId").isCurrentAccount(i);
        },
      );
      return d.success
        ? o("WAWebLabyrinthOwnerAccountId").isCurrentAccount(i)
          ? o("WAResultOrError").makeResult({
              restoredAtMs: o("WATimeUtils").castToMillisTime(Date.now()),
              results: s(t, d.value),
            })
          : o("WAResultOrError").makeError({ kind: "local-account-changed" })
        : d;
    }
    function s(e, t) {
      var n = new Map(
        t.map(function (e) {
          return [e.offlineThreadingId, e];
        }),
      );
      return e.map(function (e) {
        var t = n.get(e);
        return t == null
          ? { kind: "missing", offlineThreadingId: e }
          : { kind: "found", message: t };
      });
    }
    l.restoreLabyrinthMessagesByOtid = e;
  },
  98,
);
