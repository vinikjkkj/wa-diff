__d(
  "WAWebHistorySyncClearGuard",
  ["WAWebChatConstants", "WAWebSchemaChat"],
  function (t, n, r, o, a, i, l) {
    var e = new Map();
    function s(t) {
      return e.has(t);
    }
    async function u(t, n) {
      var r;
      e.set(t, ((r = e.get(t)) != null ? r : 0) + 1);
      try {
        return await n();
      } finally {
        var o,
          a = (o = e.get(t)) != null ? o : 1;
        a === 1 ? e.delete(t) : e.set(t, a - 1);
      }
    }
    async function c(e) {
      var t,
        n,
        r = await o("WAWebSchemaChat").getChatTable().get(e.id, !1);
      return (
        r != null &&
        !s(e.id) &&
        ((t = r.accountLid) != null ? t : null) ===
          ((n = e.accountLid) != null ? n : null) &&
        (e.endOfHistoryTransferType == null ||
          r.endOfHistoryTransferType != null) &&
        !o("WAWebChatConstants").hasStoppedHistorySync(
          r.endOfHistoryTransferType,
        )
      );
    }
    ((l.isLocalHistoryClearPending = s),
      (l.withPendingLocalHistoryClear = u),
      (l.isHistorySyncChatOpen = c));
  },
  98,
);
