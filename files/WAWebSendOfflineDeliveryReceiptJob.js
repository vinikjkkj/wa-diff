__d(
  "WAWebSendOfflineDeliveryReceiptJob",
  [
    "WAComms",
    "WALogger",
    "WATimeUtils",
    "WAWebBufferedRetrySendListeners",
    "WAWebCreateNackFromStanza",
    "WAWebDeliveryReceiptClassUtils",
    "WAWebDuplicateOriginalRegistry",
    "WAWebHandleMsgSendAck",
    "WAWebHandleMsgTypes",
    "WAWebMessageReceiveFlow",
    "WAWebMsgProcessingApiUtils",
    "WAWebOfflineResumePreAckHandler",
    "WAWebPostIncomingMessageDropMetric",
    "WAWebSchemaDanglingReceipt",
    "WAWebSendAggregateDeliveryReceipts",
    "WAWebSendReceiptJobCommon",
    "WAWebSessionScope",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "cr:22371",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 2;
    async function f(t) {
      var r = [];
      if (t.length === 0) return r;
      var a = await o(
        "WAWebSendAggregateDeliveryReceipts",
      ).aggregateDeliveryReceipts(t);
      for (var i of a) {
        var l = i.isInDB,
          u = i.lookup,
          c = i.receipt,
          d = c.author,
          m = c.enc,
          p = c.externalId,
          _ = c.from,
          f = c.msgBotInfo,
          g = c.msgInfo,
          h = c.msgMeta,
          y = _.isUser() || _.isNewsletter() ? null : d,
          C = o("WAWebDuplicateOriginalRegistry").classifyDuplicateOriginal(c);
        (l
          ? (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sendAggregateOfflineReceipts] dup msg in db: ",
                  "",
                ])),
              p,
            ),
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropDuplicateMessage({
              msgMeta: h,
              msgInfo: g,
              msgBotInfo: f,
              enc: m,
              duplicateLookup: u,
              duplicateOriginalState: C,
            }),
            r.push({
              externalId: p,
              from: _,
              author: d,
              receiptClass: o(
                "WAWebDeliveryReceiptClassUtils",
              ).getDeliveryReceiptClass(_, h),
            }))
          : (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sendAggregateOfflineReceipts] dup msg not in db: ",
                  "",
                ])),
              p,
            ),
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropOldCounter({
              msgMeta: h,
              msgInfo: g,
              msgBotInfo: f,
              enc: m,
              duplicateLookup: u,
              duplicateOriginalState: C,
            }),
            o("WAWebHandleMsgSendAck").sendNack(
              p,
              _,
              h.type,
              y,
              o("WAWebCreateNackFromStanza").NackReason.SignalErrorOldCounter,
              void 0,
              h.isStatusStanza === !0 ? "status" : void 0,
            ),
            n("cr:22371") == null ||
              n("cr:22371").noteWindowsOldCounterDiscard(c)),
          o("WAWebDuplicateOriginalRegistry").observeDuplicateDrop(c, l, C));
      }
      return r;
    }
    async function g(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.waitForDanglingReceiptWrite,
        i = a === void 0 ? !0 : a,
        l = [],
        s = [];
      for (var c of e) {
        var d = c.duplicateMsgReceiptInfo,
          m = c.receiptInfo;
        (d != null && s.push(d), m != null && l.push(m));
      }
      var p = await f(s);
      ((l = l.concat(p)), D(l.length));
      var _ = new Map(),
        g = [],
        y = [];
      l.forEach(function (e) {
        var t = e.author,
          n = e.externalId,
          r = e.from,
          a = e.receiptClass,
          i = e.statusAckType;
        if (i != null) {
          y.push({
            ackClass: "status",
            ackId: n,
            to: String(r),
            tag: "ack",
            participant: null,
            type: i,
            error: null,
          });
          return;
        }
        o("WAWebDeliveryReceiptClassUtils").addReceiptByClass(_, e);
        var l = { from: String(r), author: String(t), externalId: n };
        (a != null && (l.receiptClass = a), g.push(l));
      });
      var C = String(o("WATimeUtils").unixTime()),
        b = [];
      return (
        _.forEach(function (e, t) {
          e.forEach(function (e, n) {
            var r = t.isUser() && o("WAWebUserUtils").isMeAccount(t),
              a = r
                ? o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.SENDER
                : o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.DELIVERY,
              i = r ? t : null;
            b.push(
              o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
                to: t,
                type: a,
                t: C,
                groupedReceipt: e,
                receiptClass: n,
                recipient: i,
              }),
            );
          });
        }),
        Promise.all(b).catch(function (e) {
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "sendAggregateOfflineReceipts: error sending receipts",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("offline-receipt-send-error");
        }),
        o("WAComms").cancelDeadSocketTimer(),
        y.forEach(function (e) {
          o("WAWebOfflineResumePreAckHandler").sendOfflinePreAck(e);
        }),
        await h({
          danglingAcks: y,
          danglingReceipts: g,
          msgsAndReceipts: e,
          waitForDanglingReceiptWrite: i,
        }),
        T(s, p)
      );
    }
    async function h(e) {
      var t = e.danglingAcks,
        n = e.danglingReceipts,
        a = e.msgsAndReceipts,
        i = e.waitForDanglingReceiptWrite,
        l = await Promise.allSettled([k(n, t, i), C(a)]),
        s = l[0],
        u = l[1];
      if (
        (u.status === "rejected" &&
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "sendAggregateOfflineReceipts: error sending buffered retries",
                ])),
            )
            .catching(r("getErrorSafe")(u.reason))
            .sendLogs("offline-retry-send-error"),
        s.status === "rejected")
      )
        throw s.reason;
    }
    function y(e) {
      var t = new Map(),
        n = [];
      for (var r of e) {
        var a = r.retryReceiptInfo;
        if (a != null) {
          var i = o("WAWebMsgProcessingApiUtils").getFrom(a.msgInfo);
          if (i.isHosted()) {
            n.push(a);
            continue;
          }
          var l = L(a, i),
            s = t.get(l);
          (s == null &&
            ((s = { keyedCandidates: [], keylessEntries: [] }), t.set(l, s)),
            E(a.decryptResult) >= _
              ? s.keyedCandidates.push(a)
              : s.keylessEntries.push(a));
        }
      }
      return { groupsBySender: t, hostedEntries: n };
    }
    async function C(e) {
      var t = y(e),
        n = t.groupsBySender,
        r = t.hostedEntries;
      if (!(r.length === 0 && n.size === 0)) {
        var o = [],
          a = Promise.resolve();
        (r.forEach(function (e) {
          a = a.then(function () {
            return S(e).then(function () {});
          });
        }),
          n.forEach(function (e) {
            a = a.then(async function () {
              var t = await b(e.keyedCandidates);
              o.push.apply(
                o,
                t
                  .map(function (e) {
                    return S(e, { omitKeys: !0 });
                  })
                  .concat(
                    e.keylessEntries.map(function (e) {
                      return S(e);
                    }),
                  ),
              );
            });
          }),
          await a,
          await Promise.all(o));
      }
    }
    async function b(e) {
      if (e.length === 0) return [];
      var t = [].concat(e).sort(function (e, t) {
        return E(t.decryptResult) - E(e.decryptResult);
      });
      return v(t, 0);
    }
    async function v(e, t) {
      if (t >= e.length) return [];
      var n = await S(e[t]);
      return n ? e.slice(t + 1) : v(e, t + 1);
    }
    function S(e, t) {
      return new Promise(function (n) {
        var r = !1,
          o = function (t) {
            r || ((r = !0), n(t));
          };
        R(
          e,
          babelHelpers.extends({}, t, { onRetryStanzaDispatched: o }),
        ).finally(function () {
          return o(!1);
        });
      });
    }
    async function R(e, t) {
      var n = e.decryptResult,
        a = e.externalId,
        i = e.msgInfo,
        l = e.send;
      try {
        o("WAWebBufferedRetrySendListeners").notifyBufferedRetrySend(i);
        var s = t != null ? l(t) : l();
        await o("WAWebMessageReceiveFlow").trackMessageReceiveReceipt(
          a,
          s,
          n.result,
          "buffered_retry",
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "sendReceipt failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("send-receipt-error", { sampling: 0.01 });
      }
    }
    function L(e, t) {
      var n,
        r,
        a = e.decryptResult,
        i = e.msgInfo,
        l =
          i.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT
            ? null
            : (n = i.preMatChat) != null
              ? n
              : i.author,
        s = l != null ? l : t,
        u =
          t.isUser() &&
          !t.isBot() &&
          !o("WAWebUserUtils").isMeAccount(
            o("WAWebWidFactory").asUserWidOrThrow(t),
          ),
        c =
          (r = a.deferReason == null ? a.sessionScope : null) != null
            ? r
            : o("WAWebSessionScope").SessionScope.DEFAULT;
      return s.toString() + "|" + c + "|" + (u ? "1" : "0");
    }
    function E(e) {
      return e.deferReason == null && e.retryCount != null
        ? e.retryCount + 1
        : 1;
    }
    async function k(e, t, n) {
      if (!(e.length === 0 && t.length === 0)) {
        var r = o("WAWebSchemaDanglingReceipt")
          .getTable()
          .create({ receipts: e, acks: t });
        if (n) {
          await r;
          return;
        }
        r.catch(I);
      }
    }
    function I(e) {
      o("WALogger")
        .ERROR(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "sendAggregateOfflineReceipts: dangling receipt write failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("offline-receipt-dangling-write-error", { sampling: 0.01 });
    }
    function T(e, t) {
      var n = new Set(
        t.map(function (e) {
          var t = e.externalId;
          return t;
        }),
      );
      return e
        .map(function (e) {
          var t = e.externalId;
          return t;
        })
        .filter(function (e) {
          return !n.has(e);
        });
    }
    function D(e) {
      e !== 0 &&
        o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "sendAggregateOfflineReceipts: ",
              " receipts are ready to be sent",
            ])),
          e,
        );
    }
    ((l.handleDuplicateMsgReceipts = f), (l.sendAggregateOfflineReceipts = g));
  },
  98,
);
