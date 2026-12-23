__d(
  "WAWebWorkCopyReceiptStore",
  ["WATimeUtils", "WAWebModelStorageUtils", "WAWebSchemaWOArchiveReceipt"],
  function (t, n, r, o, a, i, l) {
    var e = 60 * o("WATimeUtils").DAY_SECONDS;
    async function s(t, n) {
      var r = c(t, n);
      return r == null ||
        !o("WAWebSchemaWOArchiveReceipt").canUseWorkCopyReceiptTable()
        ? !1
        : o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["work-copy-receipt"],
              async function () {
                var n = o(
                    "WAWebSchemaWOArchiveReceipt",
                  ).getWorkCopyReceiptTable(),
                  a = await n.get(t.id),
                  i = o("WATimeUtils").unixTime();
                return a != null && a.expiresAt > i
                  ? a.retryKey === r
                  : (await n.createOrReplace({
                      msgId: t.id,
                      retryKey: r,
                      expiresAt: i + e,
                    }),
                    !0);
              },
              "seedWorkCopyReceipt",
            );
    }
    async function u(e, t) {
      var n = c(e, t);
      if (
        n == null ||
        !o("WAWebSchemaWOArchiveReceipt").canUseWorkCopyReceiptTable()
      )
        return !1;
      var r = await o("WAWebSchemaWOArchiveReceipt")
        .getWorkCopyReceiptTable()
        .get(e.id);
      return (
        r != null &&
        r.expiresAt > o("WATimeUtils").unixTime() &&
        r.retryKey === n
      );
    }
    function c(e, t) {
      var n = t != null ? t : e.remote;
      return n.isLid() ? e.toString() + "/" + n.toString() : null;
    }
    async function d(e) {
      o("WAWebSchemaWOArchiveReceipt").canUseWorkCopyReceiptTable() &&
        (await o("WAWebSchemaWOArchiveReceipt")
          .getWorkCopyReceiptTable()
          .remove(e));
    }
    async function m() {
      o("WAWebSchemaWOArchiveReceipt").canUseWorkCopyReceiptTable() &&
        (await o("WAWebSchemaWOArchiveReceipt")
          .getWorkCopyReceiptTable()
          .bulkDeleteRange(["expiresAt"], 0, o("WATimeUtils").unixTime() + 1));
    }
    ((l.seedWorkCopyReceipt = s),
      (l.hasPendingWorkCopy = u),
      (l.acknowledgeWorkCopyReceipt = d),
      (l.pruneExpiredWorkCopyReceipts = m));
  },
  98,
);
