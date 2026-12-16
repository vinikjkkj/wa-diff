__d(
  "WAWebPersistedQueues",
  [
    "WALogger",
    "WAWebAddonDeletionQueue",
    "WAWebBackendEventBus",
    "WAWebDbEncryptionKey",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebIndexedDB",
    "WAWebJobsMigrationGating",
    "WAWebKeyShareQueue",
    "WAWebMetaAiThreadServerDeleteQueue",
    "WAWebNoop",
    "WAWebODS",
    "WAWebPersistedQueuesRegistry",
    "WAWebResendMsgQueue",
    "WAWebWormCallbacks",
    "WAWormQueue",
    "getErrorSafe",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = "persisted_queues",
      d = 10,
      m = null,
      p = !1;
    function _(e) {
      if (m != null) return m;
      var t = y().then(function (n) {
        return f(n, e, t);
      });
      return (
        (m = t),
        t.catch(function () {
          m === t && (m = null);
        }),
        t
      );
    }
    function f(e, t, n) {
      e ? g(t) : r("WAWebIndexedDB") != null && m === n && (m = null);
    }
    function g(e) {
      if (o("WAWebJobsMigrationGating").isPersistedQueuesEnabled()) {
        if (
          e ||
          o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd
        ) {
          h();
          return;
        }
        o("WAWebEventsWaitForOfflineDeliveryEnd")
          .waitForOfflineDeliveryEnd({ ignoreInit: !0 })
          .finally(h);
      }
    }
    function h() {
      (o("WAWebAddonDeletionQueue").startAddonDeletionQueueDrain(),
        o("WAWebKeyShareQueue").startKeyShareQueue(),
        o(
          "WAWebMetaAiThreadServerDeleteQueue",
        ).startMetaAiThreadServerDeleteQueue(),
        o("WAWebResendMsgQueue").startResendQueues());
    }
    async function y() {
      var t = await C();
      return t == null
        ? (r("WAWebODS").incr("web.persisted_queues.error.unpersisted"), !1)
        : (o("WAWebPersistedQueuesRegistry").bindPersistedQueues(t),
          await o("WAWebPersistedQueuesRegistry")
            .recordNewestStoredQueueIds()
            .catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[persisted-queues] reading the newest rows failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .tags("messaging")
                .sendLogs("persisted-queues-newest-rows-read-failed", {
                  sampling: 0.01,
                });
            }),
          !0);
    }
    async function C() {
      if (r("WAWebIndexedDB") == null) return null;
      try {
        return (
          await o("WAWebDbEncryptionKey").DbEncKeyStore.waitForWormEarKey(),
          o("WAWebWormCallbacks").setupWAWebWormCallbacks(),
          await o("WAWormQueue").openWAWormQueueDatabase({
            blockingErrorThreshold: d,
            dbAlias: o("WAWebPersistedQueuesRegistry")
              .PERSISTED_QUEUES_DB_ALIAS,
            dbName: c,
            encKey: o("WAWebDbEncryptionKey").DbEncKeyStore.getWormEarKey(),
            makeDriver: o("WAWormQueue").makeWAWormQueueEarSyncDriver,
            odsLogger: {
              log: function (t) {
                (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[persisted-queues] ",
                      "",
                    ])),
                  t,
                ),
                  v(t));
              },
            },
            onBlockingError: function (t) {
              (r("WAWebODS").incr("web.persisted_queues.error.blocking"), b(t));
            },
            qplEvent: r("qpl")._(891432473, "3638"),
            schema: o("WAWebPersistedQueuesRegistry").persistedQueueStores,
          })
        );
      } catch (e) {
        return (
          o("WAWormQueue").logWAWormQueueDbInitFailure(
            o("WAWebPersistedQueuesRegistry").PERSISTED_QUEUES_DB_ALIAS,
            e,
          ),
          null
        );
      }
    }
    function b(e) {
      p ||
        ((p = !0),
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[persisted-queues] unrecoverable: ",
                "",
              ])),
            e,
          )
          .sendLogs("persisted-queues-unrecoverable"));
    }
    function v(e) {
      var t = o("WAWebPersistedQueuesRegistry").PERSISTED_QUEUES_DB_ALIAS + ".",
        n = e.startsWith(t) ? e.slice(t.length) : e;
      e: {
        if (n === "error.db_stale") {
          r("WAWebODS").incr("web.persisted_queues.error.db_stale");
          break e;
        }
        if (n === "error.db_close") {
          r("WAWebODS").incr("web.persisted_queues.error.db_close");
          break e;
        }
        if (n === "error.large_idb_value") {
          r("WAWebODS").incr("web.persisted_queues.error.large_idb_value");
          break e;
        }
        {
          r("WAWebNoop")();
          break e;
        }
      }
    }
    ((l.recordAddonDeletions = o(
      "WAWebAddonDeletionQueue",
    ).recordAddonDeletions),
      (l.requestKeyShareNow = o("WAWebKeyShareQueue").requestKeyShareNow),
      (l.enqueueMetaAiThreadServerDeleteNow = o(
        "WAWebMetaAiThreadServerDeleteQueue",
      ).enqueueMetaAiThreadServerDeleteNow),
      (l.runGroupMsgResendQueued = o(
        "WAWebResendMsgQueue",
      ).runGroupMsgResendQueued),
      (l.runUserMsgResendQueued = o(
        "WAWebResendMsgQueue",
      ).runUserMsgResendQueued),
      (l.ensurePersistedQueuesOpen = _));
  },
  98,
);
