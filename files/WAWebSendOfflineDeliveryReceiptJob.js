__d(
  "WAWebSendOfflineDeliveryReceiptJob",
  [
    "WAComms",
    "WALogger",
    "WATimeUtils",
    "WAWebCreateNackFromStanza",
    "WAWebDeliveryReceiptClassUtils",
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
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = 2;
    async function g(t) {
      var r = [];
      if (t.length === 0) return r;
      var a = await o(
        "WAWebSendAggregateDeliveryReceipts",
      ).aggregateDeliveryReceipts(t);
      for (var i of a) {
        var l = i.isInDB,
          u = i.receipt,
          c = u.author,
          d = u.enc,
          m = u.externalId,
          p = u.from,
          _ = u.msgBotInfo,
          f = u.msgInfo,
          g = u.msgMeta,
          h = p.isUser() || p.isNewsletter() ? null : c;
        l
          ? (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[sendAggregateOfflineReceipts] dup msg in db: ",
                  "",
                ])),
              m,
            ),
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropDuplicateMessage({
              msgMeta: g,
              msgInfo: f,
              msgBotInfo: _,
              enc: d,
            }),
            r.push({
              externalId: m,
              from: p,
              author: c,
              receiptClass: o(
                "WAWebDeliveryReceiptClassUtils",
              ).getDeliveryReceiptClass(p, g),
            }))
          : (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sendAggregateOfflineReceipts] dup msg not in db: ",
                  "",
                ])),
              m,
            ),
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropOldCounter({
              msgMeta: g,
              msgInfo: f,
              msgBotInfo: _,
              enc: d,
            }),
            o("WAWebHandleMsgSendAck").sendNack(
              m,
              p,
              g.type,
              h,
              o("WAWebCreateNackFromStanza").NackReason.SignalErrorOldCounter,
              void 0,
              g.isStatusStanza === !0 ? "status" : void 0,
            ),
            n("cr:22371") == null ||
              n("cr:22371").noteWindowsOldCounterDiscard(u));
      }
      return r;
    }
    async function h(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.waitForDanglingReceiptWrite,
        i = a === void 0 ? !0 : a,
        l = $();
      P(l, function () {
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "sendAggregateOfflineReceipts",
            ])),
        );
      });
      var s = [],
        d = [];
      for (var m of e) {
        var p = m.duplicateMsgReceiptInfo,
          _ = m.receiptInfo;
        (p != null && d.push(p), _ != null && s.push(_));
      }
      var f = await g(d);
      ((s = s.concat(f)), x(l, s.length));
      var h = new Map(),
        C = [],
        b = [];
      s.forEach(function (e) {
        var t = e.author,
          n = e.externalId,
          r = e.from,
          a = e.receiptClass,
          i = e.statusAckType;
        if (i != null) {
          b.push({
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
        o("WAWebDeliveryReceiptClassUtils").addReceiptByClass(h, e);
        var l = { from: String(r), author: String(t), externalId: n };
        (a != null && (l.receiptClass = a), C.push(l));
      });
      var v = String(o("WATimeUtils").unixTime()),
        S = [];
      return (
        h.forEach(function (e, t) {
          e.forEach(function (e, n) {
            var r = t.isUser() && o("WAWebUserUtils").isMeAccount(t),
              a = r
                ? o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.SENDER
                : o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.DELIVERY,
              i = r ? t : null;
            S.push(
              o("WAWebSendReceiptJobCommon").sendAggregateReceipts({
                to: t,
                type: a,
                t: v,
                groupedReceipt: e,
                receiptClass: n,
                recipient: i,
              }),
            );
          });
        }),
        Promise.all(S).catch(function (e) {
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "sendAggregateOfflineReceipts: error sending receipts",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("offline-receipt-send-error");
        }),
        o("WAComms").cancelDeadSocketTimer(),
        b.forEach(function (e) {
          o("WAWebOfflineResumePreAckHandler").sendOfflinePreAck(e);
        }),
        await y({
          danglingAcks: b,
          danglingReceipts: C,
          msgsAndReceipts: e,
          waitForDanglingReceiptWrite: i,
        }),
        D(d, f)
      );
    }
    async function y(e) {
      var t = e.danglingAcks,
        n = e.danglingReceipts,
        a = e.msgsAndReceipts,
        i = e.waitForDanglingReceiptWrite,
        l = await Promise.allSettled([I(n, t, i), b(a)]),
        s = l[0],
        u = l[1];
      if (
        (u.status === "rejected" &&
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "sendAggregateOfflineReceipts: error sending buffered retries",
                ])),
            )
            .catching(r("getErrorSafe")(u.reason))
            .sendLogs("offline-retry-send-error"),
        s.status === "rejected")
      )
        throw s.reason;
    }
    function C(e) {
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
          var l = E(a, i),
            s = t.get(l);
          (s == null &&
            ((s = { keyedCandidates: [], keylessEntries: [] }), t.set(l, s)),
            k(a.decryptResult) >= f
              ? s.keyedCandidates.push(a)
              : s.keylessEntries.push(a));
        }
      }
      return { groupsBySender: t, hostedEntries: n };
    }
    async function b(e) {
      var t = C(e),
        n = t.groupsBySender,
        r = t.hostedEntries;
      if (!(r.length === 0 && n.size === 0)) {
        var o = [],
          a = Promise.resolve();
        (r.forEach(function (e) {
          a = a.then(function () {
            return R(e).then(function () {});
          });
        }),
          n.forEach(function (e) {
            a = a.then(async function () {
              var t = await v(e.keyedCandidates);
              o.push.apply(
                o,
                t
                  .map(function (e) {
                    return R(e, { omitKeys: !0 });
                  })
                  .concat(
                    e.keylessEntries.map(function (e) {
                      return R(e);
                    }),
                  ),
              );
            });
          }),
          await a,
          await Promise.all(o));
      }
    }
    async function v(e) {
      if (e.length === 0) return [];
      var t = [].concat(e).sort(function (e, t) {
        return k(t.decryptResult) - k(e.decryptResult);
      });
      return S(t, 0);
    }
    async function S(e, t) {
      if (t >= e.length) return [];
      var n = await R(e[t]);
      return n ? e.slice(t + 1) : S(e, t + 1);
    }
    function R(e, t) {
      return new Promise(function (n) {
        var r = !1,
          o = function (t) {
            r || ((r = !0), n(t));
          };
        L(
          e,
          babelHelpers.extends({}, t, { onRetryStanzaDispatched: o }),
        ).finally(function () {
          return o(!1);
        });
      });
    }
    async function L(e, t) {
      var n = e.decryptResult,
        a = e.externalId,
        i = e.send;
      try {
        var l = t != null ? i(t) : i();
        await o("WAWebMessageReceiveFlow").trackMessageReceiveReceipt(
          a,
          l,
          n.result,
          "buffered_retry",
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "sendReceipt failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("send-receipt-error", { sampling: 0.01 });
      }
    }
    function E(e, t) {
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
    function k(e) {
      return e.deferReason == null && e.retryCount != null
        ? e.retryCount + 1
        : 1;
    }
    async function I(e, t, n) {
      if (!(e.length === 0 && t.length === 0)) {
        var r = o("WAWebSchemaDanglingReceipt")
          .getTable()
          .create({ receipts: e, acks: t });
        if (n) {
          await r;
          return;
        }
        r.catch(T);
      }
    }
    function T(e) {
      o("WALogger")
        .ERROR(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "sendAggregateOfflineReceipts: dangling receipt write failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("offline-receipt-dangling-write-error", { sampling: 0.01 });
    }
    function D(e, t) {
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
    function x(e, t) {
      (e && t === 0) ||
        o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "sendAggregateOfflineReceipts: ",
              " receipts are ready to be sent",
            ])),
          t,
        );
    }
    function $() {
      try {
        return r("justknobx")._("8711");
      } catch (e) {
        return !1;
      }
    }
    function P(e, t) {
      e || t();
    }
    ((l.handleDuplicateMsgReceipts = g), (l.sendAggregateOfflineReceipts = h));
  },
  98,
);
