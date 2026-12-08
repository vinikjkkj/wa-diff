__d(
  "WAWebSeedHistorySyncLearnedPnState",
  [
    "WAJids",
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebLearnedPnState",
    "WAWebLidAwareContactsDB",
    "WAWebModelStorageUtils",
    "WAWebProtobufsHistorySync.pb",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      if (
        !(
          !t.some(function (e) {
            return e.pnLearnState != null;
          }) ||
          !o("WAWebABProps").getABPropConfigValue(
            "username_pn_sharing_receiver_enabled",
          ) ||
          !o("WAWebABProps").getABPropConfigValue(
            "username_pn_sharing_history_sync_enabled",
          )
        )
      ) {
        var n = r("compactMap")(t, function (e) {
          var t = e.lid != null ? o("WAJids").validateLidUserJid(e.lid) : null,
            n = c(e.pnLearnState);
          return t != null && n != null ? { lid: t, learnedPnState: n } : null;
        });
        if (n.length !== 0) {
          var a = await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["contact"],
              async function () {
                var e = await r("WAWebLidAwareContactsDB").bulkGet(
                    n.map(function (e) {
                      var t = e.lid;
                      return t;
                    }),
                  ),
                  t = n.filter(function (t, n) {
                    var r;
                    return (
                      ((r = e[n]) == null ? void 0 : r.learnedPnState) == null
                    );
                  });
                return (
                  t.length > 0 &&
                    (await r(
                      "WAWebLidAwareContactsDB",
                    ).bulkCreateOrMergeLidLearnedPnStates(t)),
                  t
                );
              },
              "seedHistorySyncLearnedPnState",
            )
            .catch(function (t) {
              return (
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] Could not persist phone number visibility from history",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("history-sync-seed-pn-state-failed"),
                []
              );
            });
          a.length > 0 &&
            (await o("WAWebBackendApi")
              .frontendSendAndReceive("seedContactsLearnedPnState", {
                fills: a,
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[history sync] Could not publish phone number visibility from history",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("history-sync-seed-pn-state-publish-failed");
              }));
        }
      }
    }
    function c(e) {
      return e === o("WAWebProtobufsHistorySync.pb").Account$PnLearnState.SHARED
        ? o("WAWebLearnedPnState").LearnedPnState.Shared
        : e === o("WAWebProtobufsHistorySync.pb").Account$PnLearnState.HIDDEN
          ? o("WAWebLearnedPnState").LearnedPnState.Hidden
          : void 0;
    }
    l.seedHistorySyncLearnedPnState = u;
  },
  98,
);
