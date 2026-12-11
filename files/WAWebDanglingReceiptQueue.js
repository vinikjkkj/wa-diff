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
      d = new Set(),
      m = Promise.resolve(),
      p = {
        clear: function () {
          return o("WAWebWorkerOnlineMessageAdmission")
            .workerOnlineMessageAdmission.queue != null
            ? Promise.resolve()
            : _(h, { excludeUnsentKeptAcks: !0 });
        },
      };
    async function _(t, n) {
      if (!r("WAWebNetworkStatus").online) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[dangling-receipt-queue] clear: skip, offline",
            ])),
        );
        return;
      }
      await m;
      var a = await o("WAWebSchemaDanglingReceipt").getTable().allPrimaryKeys();
      f(a);
      var i =
        (n == null ? void 0 : n.excludeUnsentKeptAcks) === !0
          ? a.filter(function (e) {
              return !d.has(e);
            })
          : a;
      if (!(await t(i))) {
        i.length > 0 &&
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[dangling-receipt-queue] clear: skip, no ping response",
              ])),
          );
        return;
      }
      i.length > 0 &&
        (await o("WAWebSchemaDanglingReceipt").getTable().bulkRemove(i),
        i.forEach(function (e) {
          d.delete(e);
        }),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[dangling-receipt-queue] clear: removed ",
              " rows",
            ])),
          i.length,
        ));
    }
    function f(e) {
      var t = new Set(e);
      d.forEach(function (e) {
        t.has(e) || d.delete(e);
      });
    }
    async function g(e) {
      var t = e.filter(function (e) {
        return e.tag === "ack";
      });
      if (t.length !== 0) {
        var n = (async function () {
          try {
            var e = await o("WAWebSchemaDanglingReceipt")
              .getTable()
              .create({
                receipts: [],
                acks: t.map(function (e) {
                  return o("WAWebOfflineResumePreAckHandler").toDanglingAck(e);
                }),
              });
            d.add(e);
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
        })();
        ((m = m.then(function () {
          return n;
        })),
          await n);
      }
    }
    async function h(e) {
      return e.length === 0 ? !1 : o("WAWebCommsSendPing").blockSendPing();
    }
    ((l.danglingReceiptQueue = p),
      (l.clearConfirmedDanglingReceipts = _),
      (l.keepAcksInDanglingQueue = g));
  },
  98,
);
