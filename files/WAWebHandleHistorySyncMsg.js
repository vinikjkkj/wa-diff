__d(
  "WAWebHandleHistorySyncMsg",
  [
    "WALogger",
    "WAWebAddonProcessMsgs",
    "WAWebBackendErrors",
    "WAWebCallsOnlyGating",
    "WAWebCheckUpdateOrphanReactions",
    "WAWebDBDrainBotOrphansForHistoryMsgs",
    "WAWebDBProcessRecentAndFullHistorySyncMessage",
    "WAWebSyncdOrphanWorkerCompatible",
    "WAWebWorkerSafeBackendApi",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      var n = t.afterStoreEffects,
        a = t.associatedMsgs,
        i = t.canCommit,
        l = t.chatsWithRecentOrFullSyncMsgs,
        u = t.chunkOrder,
        c = t.lastMsgs,
        d = t.missingParentsCache,
        m = t.omittedHistoryReplay,
        p = t.recentOrFullSyncMsgs,
        _ = t.syncType,
        f = t.threadMsgs,
        g = t.unifiedAddons;
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[history sync] handling recent/full/on-demand sync msgs",
            ])),
        ),
        !o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled())
      ) {
        await Promise.resolve();
        var h;
        try {
          h = await o(
            "WAWebDBProcessRecentAndFullHistorySyncMessage",
          ).storeRecentAndFullHistSyncMessages(
            p,
            l,
            _,
            u,
            a,
            d,
            f,
            i == null ? void 0 : { tables: ["chat"], check: i },
            n,
            m,
          );
        } catch (e) {
          return e instanceof o("WAWebBackendErrors").LogoutDrop
            ? void 0
            : (o(
                "WAWebDBProcessRecentAndFullHistorySyncMessage",
              ).reportProgressiveHistorySyncError(e),
              i == null ? void 0 : "failed");
        }
        return h === !1
          ? "cancelled"
          : Promise.resolve()
              .then(function () {
                var e = l.map(function (e) {
                    return e;
                  }),
                  t = p.map(function (e) {
                    return e.id.toString();
                  });
                o("WAWebCheckUpdateOrphanReactions")
                  .checkUpdateForOrphanReactions(t)
                  .catch(function (e) {
                    var t = r("getErrorSafe")(e);
                    o("WALogger")
                      .ERROR(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "[history sync] error occurred",
                          ])),
                      )
                      .catching(t)
                      .sendLogs(
                        "handleProgressiveHistorySyncMsgs: error checking orphan reactions",
                      );
                  });
                var n = f.flatMap(function (e) {
                  var t;
                  return ((t = e.threadIds) != null ? t : []).map(function (e) {
                    return e.toString();
                  });
                });
                return o(
                  "WAWebSyncdOrphanWorkerCompatible",
                ).checkOrphanMutations(t, e, n);
              })
              .then(function () {
                return o(
                  "WAWebDBDrainBotOrphansForHistoryMsgs",
                ).drainBotOrphansForHistoryMsgs(p);
              })
              .then(function () {
                return Promise.all(g).then(function (e) {
                  var t;
                  return o("WAWebAddonProcessMsgs").processHistoryMsgs(
                    (t = []).concat.apply(t, e),
                  );
                });
              })
              .then(async function () {
                for (var e of c) {
                  if (!e || !e.id || !e.id.remote) return;
                  var t = e.id.remote;
                  if (t.isNewsletter()) return;
                  await o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
                    "processLastMsgs",
                    {
                      chatId: t,
                      msgObjs: [e],
                      meta: { add: "last", isHistory: !0 },
                      processMessagesOrigin: "historyMsgHandlerAction",
                      chatMsgsCollection: null,
                    },
                  );
                }
              })
              .catch(
                o("WAWebDBProcessRecentAndFullHistorySyncMessage")
                  .reportProgressiveHistorySyncError,
              );
      }
    }
    l.handleProgressiveHistorySyncMsgs = u;
  },
  98,
);
