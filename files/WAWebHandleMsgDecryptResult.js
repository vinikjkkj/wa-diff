__d(
  "WAWebHandleMsgDecryptResult",
  [
    "WALogger",
    "WAWebBackendEventBus",
    "WAWebBoolFunc",
    "WAWebDBReportingTokenUtils",
    "WAWebDeliveryReceiptClassUtils",
    "WAWebGetMessageCache",
    "WAWebGroupAgentReceipts",
    "WAWebHandleDeferredBotOrphan",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgMetaUtils",
    "WAWebHandleMsgSendReceipt",
    "WAWebHandleMsgTypes",
    "WAWebIncomingMsgReceiptPlan",
    "WAWebMessageReceiveFlow",
    "WAWebMsgProcessingApiUtils",
    "WAWebNoop",
    "WAWebOfflineHandler",
    "cr:22371",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var a = t.decryptResult,
        i = t.deferCheckpointUntilMessageStaged,
        l = i === void 0 ? !1 : i,
        s = t.input,
        d = t.msgKey,
        m = t.node,
        p = t.releaseCheckpointHold,
        _ = p === void 0 ? r("WAWebNoop") : p,
        f = s.encs,
        g = s.msgBotInfo,
        h = s.msgInfo,
        y = s.msgMeta,
        C = h.externalId,
        b = 1;
      if (a.result === o("WAWebHandleMsgTypes").E2EProcessResult.DEFERRED)
        return (
          _(),
          o("WAWebDBReportingTokenUtils").maybeStoreReportingTag({
            msgKey: d,
            stanzaId: h.externalId,
            msgTs: h.ts,
            incomingMsgReportingTokenInfo: s.reportingTokenInfo,
          }),
          await o("WAWebHandleDeferredBotOrphan").handleDeferredBotOrphan({
            canNack: c(s),
            decryptResult: a,
            input: s,
            node: m,
          }),
          !1
        );
      (h.offline != null &&
        o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.processMessageDecryptResult(a.result),
        n("cr:22371") == null ||
          n("cr:22371").noteWindowsDecryptResult(h, a.result, f),
        a.result !== o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
          o("WAWebDBReportingTokenUtils").maybeStoreReportingTag({
            msgKey: d,
            stanzaId: h.externalId,
            msgTs: h.ts,
            incomingMsgReportingTokenInfo: s.reportingTokenInfo,
          }));
      var v = c(s);
      e: {
        var S = o("WAWebIncomingMsgReceiptPlan").getIncomingMsgReceiptPlan({
          canNack: v,
          decryptResult: a,
          deferCheckpointUntilMessageStaged: l,
          msgInfo: h,
          msgMeta: y,
          sendsGroupAgentDeliveryReceipt: u(s, a),
        });
        if (
          S ===
          o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
            .AggregateDuplicateCheck
        ) {
          o("WAWebGetMessageCache")
            .getMessageCache()
            .addMessages(
              [
                {
                  duplicateMsgReceiptInfo: {
                    externalId: h.externalId,
                    from: o("WAWebMsgProcessingApiUtils").getFrom(h),
                    author: h.author,
                    msgInfo: h,
                    msgMeta: y,
                    msgBotInfo: g,
                    enc: a.failedEnc || f[0],
                    hasHideFailEnc: f.some(function (e) {
                      return e.hideFail;
                    }),
                    msgReceivedTimes: b,
                  },
                },
              ],
              h.offline == null,
            );
          break e;
        }
        if (
          S === o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan.SendNow
        ) {
          l &&
            o("WAWebGetMessageCache")
              .getMessageCache()
              .releaseCheckpointHoldsOfStagedRow(d);
          var R = o("WAWebMessageReceiveFlow")
            .trackMessageReceiveReceipt(
              C,
              o("WAWebHandleMsgSendReceipt").sendReceipt(h, y, a, {
                canNack: v,
                sendsGroupAgentDeliveryReceipt: u(s, a),
              }),
              a.result,
            )
            .then(o("WAWebBoolFunc").returnTrue, function (t) {
              return (
                o("WALogger")
                  .ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "sendReceipt failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("send-receipt-error", { sampling: 0.01 }),
                !1
              );
            });
          if (l && !(await R)) return !0;
          break e;
        }
        if (
          S ===
          o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
            .AggregateDeliveryReceipt
        ) {
          o("WAWebGetMessageCache")
            .getMessageCache()
            .addMessages(
              [
                {
                  receiptInfo: {
                    externalId: h.externalId,
                    from: o("WAWebMsgProcessingApiUtils").getFrom(h),
                    author: h.author,
                    receiptClass: o(
                      "WAWebDeliveryReceiptClassUtils",
                    ).getDeliveryReceiptClass(
                      o("WAWebMsgProcessingApiUtils").getFrom(h),
                      y,
                    ),
                  },
                },
              ],
              !1,
            );
          break e;
        }
        if (
          S ===
          o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
            .AggregateRetryReceipt
        ) {
          o("WAWebGetMessageCache")
            .getMessageCache()
            .addMessages(
              [
                {
                  retryReceiptInfo: {
                    decryptResult: a,
                    externalId: h.externalId,
                    msgInfo: h,
                    msgMeta: y,
                    send: function (t) {
                      return o("WAWebHandleMsgSendReceipt").sendReceipt(
                        h,
                        y,
                        a,
                        t,
                      );
                    },
                  },
                },
              ],
              o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
            );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            S,
        );
      }
      return !1;
    }
    function u(e, t) {
      return (
        t.result === o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
        o("WAWebGroupAgentReceipts").shouldSendGroupAgentDeliveryReceipt(e)
      );
    }
    function c(e) {
      var t = e.encs,
        n = e.msgMeta,
        r = t.some(function (e) {
          return e.hideFail;
        });
      return r
        ? o("WAWebHandleMsgMetaUtils").isReactionMsgMeta(n) ||
            o("WAWebHandleMsgMetaUtils").isPollVoteMsgMeta(n)
        : n.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.text ||
            n.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.media ||
            n.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.medianotify ||
            n.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.poll;
    }
    ((l.handleDecryptResult = s),
      (l.sendsGroupAgentDeliveryReceipt = u),
      (l.canNackMessage = c));
  },
  98,
);
