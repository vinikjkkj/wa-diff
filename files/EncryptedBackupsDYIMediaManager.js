__d(
  "EncryptedBackupsDYIMediaManager",
  [
    "MsgrSchedulerQPL",
    "NativeSchedulerTickStrategy",
    "Promise",
    "TaskScheduler",
    "WAMediaManager",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = new Map(),
      c = new Map();
    function d(e, t, n) {
      var r = u.get(e);
      r == null ? u.set(e, new Map([[t, n]])) : r.set(t, n);
    }
    function m(e, t, n) {
      c.set(e, { protocolMsgId: t, sortOrderMs: n });
    }
    var p = o("TaskScheduler").taskScheduler(
      "DYIMediaManager",
      {
        concurrency: 4,
        failOnTimeout: !0,
        promotionTimeoutMs: 3e4,
        timeoutMs: 12e4,
      },
      o("NativeSchedulerTickStrategy").makeNativeSchedulerTickStrategy(),
    );
    p.setLifecycleListener(
      o("MsgrSchedulerQPL").makeMsgrSchedulerQPLListener(),
    );
    function _() {
      return (
        s == null &&
          (s = o("WAMediaManager").createMediaManager({
            dbCallbacks: {
              deleteChunkByPlaintextHash: function () {
                return (e || (e = n("Promise"))).resolve();
              },
              getChunkByPlaintextHash: function () {
                return (e || (e = n("Promise"))).resolve(null);
              },
              getMediaEntries: function (r) {
                return (e || (e = n("Promise"))).resolve(u.get(r));
              },
              getProtocolMsgIdAndSortOrderMs: function (r) {
                return (e || (e = n("Promise"))).resolve(c.get(r));
              },
              storeChunkByPlaintextHash: function () {
                return (e || (e = n("Promise"))).resolve();
              },
            },
            scheduler: p,
          })),
        s
      );
    }
    ((l.addMediaEntry = d), (l.addMessage = m), (l.dyiMediaManager = _));
  },
  98,
);
