__d(
  "MAWMarkThreadAsUnreadApi",
  ["MAWInMemoryThreadStore", "MAWTimeUtils", "WATimeUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t) {
      await o("MAWInMemoryThreadStore").inMemoryThreadsReady;
      var e = o("MAWInMemoryThreadStore")
        .getNonTxReadonlyInMemoryThreadStore()
        .get(t);
      if (e != null) {
        var n = o("MAWTimeUtils").ensureValidMillisTime(e.newestMsgTs);
        n == null ||
          n === o("WATimeUtils").castToMillisTime(0) ||
          o("MAWInMemoryThreadStore")
            .getNonTxReadwriteInMemoryThreadStore()
            .store(babelHelpers.extends({}, e, { lastReadMsg: null }));
      }
    };
    l.markThreadAsUnread = e;
  },
  98,
);
