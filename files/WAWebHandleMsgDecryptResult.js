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
        f = t.windowsIngressSocketId,
        g = s.encs,
        h = s.msgBotInfo,
        y = s.msgInfo,
        C = s.msgMeta,
        b = y.externalId,
        v = 1;
      if (a.result === o("WAWebHandleMsgTypes").E2EProcessResult.DEFERRED)
        return (
          _(),
          o("WAWebDBReportingTokenUtils").maybeStoreReportingTag({
            msgKey: d,
            stanzaId: y.externalId,
            msgTs: y.ts,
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
      (y.offline != null &&
        o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.processMessageDecryptResult(a.result),
        a.result !== o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
          a.result !==
            o("WAWebHandleMsgTypes").E2EProcessResult.APPDATA_MISMATCH &&
          o("WAWebDBReportingTokenUtils").maybeStoreReportingTag({
            msgKey: d,
            stanzaId: y.externalId,
            msgTs: y.ts,
            incomingMsgReportingTokenInfo: s.reportingTokenInfo,
          }));
      var S = c(s),
        R = o("WAWebIncomingMsgReceiptPlan").getIncomingMsgReceiptPlan({
          canNack: S,
          decryptResult: a,
          deferCheckpointUntilMessageStaged: l,
          msgInfo: y,
          msgMeta: C,
          sendsGroupAgentDeliveryReceipt: u(s, a),
        });
      n("cr:22371") == null ||
        n("cr:22371").noteWindowsDecryptResult(
          y,
          a.result,
          g,
          f,
          R ===
            o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
              .AggregateRetryReceipt,
        );
      e: {
        if (
          R ===
          o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
            .AggregateDuplicateCheck
        ) {
          o("WAWebGetMessageCache")
            .getMessageCache()
            .addMessages(
              [
                {
                  duplicateMsgReceiptInfo: {
                    externalId: y.externalId,
                    from: o("WAWebMsgProcessingApiUtils").getFrom(y),
                    author: y.author,
                    msgInfo: y,
                    msgMeta: C,
                    msgBotInfo: h,
                    enc: a.failedEnc || g[0],
                    hasHideFailEnc: g.some(function (e) {
                      return e.hideFail;
                    }),
                    msgReceivedTimes: v,
                  },
                },
              ],
              y.offline == null,
            );
          break e;
        }
        if (
          R === o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan.SendNow
        ) {
          l &&
            o("WAWebGetMessageCache")
              .getMessageCache()
              .releaseCheckpointHoldsOfStagedRow(d);
          var L = o("WAWebMessageReceiveFlow")
            .trackMessageReceiveReceipt(
              b,
              o("WAWebHandleMsgSendReceipt").sendReceipt(y, C, a, {
                canNack: S,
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
          if (l && !(await L)) return !0;
          break e;
        }
        if (
          R ===
          o("WAWebIncomingMsgReceiptPlan").IncomingMsgReceiptPlan
            .AggregateDeliveryReceipt
        ) {
          o("WAWebGetMessageCache")
            .getMessageCache()
            .addMessages(
              [
                {
                  receiptInfo: {
                    externalId: y.externalId,
                    from: o("WAWebMsgProcessingApiUtils").getFrom(y),
                    author: y.author,
                    receiptClass: o(
                      "WAWebDeliveryReceiptClassUtils",
                    ).getDeliveryReceiptClass(
                      o("WAWebMsgProcessingApiUtils").getFrom(y),
                      C,
                    ),
                  },
                },
              ],
              !1,
            );
          break e;
        }
        if (
          R ===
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
                    externalId: y.externalId,
                    msgInfo: y,
                    msgMeta: C,
                    send: function (t) {
                      return o("WAWebHandleMsgSendReceipt").sendReceipt(
                        y,
                        C,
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
            R,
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
