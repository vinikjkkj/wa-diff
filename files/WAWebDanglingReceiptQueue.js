__d(
  "WAWebDanglingReceiptQueue",
  [
    "WALogger",
    "WAWebCommsSendPing",
    "WAWebNetworkStatus",
    "WAWebOfflineResumePreAckHandler",
    "WAWebSchemaDanglingReceipt",
    "WAWebWorkerOnlineMessageAdmission",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = {
        clear: function () {
          return o("WAWebWorkerOnlineMessageAdmission")
            .workerOnlineMessageAdmission.queue != null
            ? Promise.resolve()
            : m(_);
        },
      };
    async function m(t) {
      if (!r("WAWebNetworkStatus").online) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[dangling-receipt-queue] clear: skip, offline",
            ])),
        );
        return;
      }
      var n = await o("WAWebSchemaDanglingReceipt").getTable().allPrimaryKeys();
      if (!(await t(n))) {
        n.length > 0 &&
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[dangling-receipt-queue] clear: skip, no ping response",
              ])),
          );
        return;
      }
      (await o("WAWebSchemaDanglingReceipt").getTable().bulkRemove(n),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[dangling-receipt-queue] clear: removed ",
              " rows",
            ])),
          n.length,
        ));
    }
    async function p(e) {
      var t = e.filter(function (e) {
        return e.tag === "ack";
      });
      if (t.length !== 0)
        try {
          await o("WAWebSchemaDanglingReceipt")
            .getTable()
            .create({
              receipts: [],
              acks: t.map(function (e) {
                return o("WAWebOfflineResumePreAckHandler").toDanglingAck(e);
              }),
            });
        } catch (e) {
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[dangling-receipt-queue] keeping ",
                  " acks failed",
                ])),
              t.length,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("dangling-receipt-queue-keep-acks-failed", {
              sampling: 0.01,
            });
        }
    }
    async function _(e) {
      return e.length === 0 ? !1 : o("WAWebCommsSendPing").blockSendPing();
    }
    ((l.danglingReceiptQueue = d),
      (l.clearConfirmedDanglingReceipts = m),
      (l.keepAcksInDanglingQueue = p));
  },
  98,
);
