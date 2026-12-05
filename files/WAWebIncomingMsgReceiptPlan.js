__d(
  "WAWebIncomingMsgReceiptPlan",
  [
    "$InternalEnum",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgSendReceipt",
    "WAWebHandleMsgTypes",
    "WAWebMessageQueueImpl",
    "WAWebRuntimeEnvironmentUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
      "AggregateDuplicateCheck",
      "SendNow",
      "AggregateDeliveryReceipt",
      "AggregateRetryReceipt",
    ]);
    function s(t) {
      var n = t.canNack,
        r = t.decryptResult,
        a = t.deferCheckpointUntilMessageStaged,
        i = a === void 0 ? !1 : a,
        l = t.msgInfo,
        s = t.msgMeta,
        d = t.sendsGroupAgentDeliveryReceipt;
      return r.result ===
        o("WAWebHandleMsgTypes").E2EProcessResult.SIGNAL_OLD_COUNTER_ERROR && n
        ? e.AggregateDuplicateCheck
        : l.offline == null ||
            l.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer ||
            o("WAWebHandleMsgSendReceipt").isCoexV2SenderReceiptMessage(l) ||
            o("WAWebHandleMsgSendReceipt").isCoexV2PeerDeliveryReceiptMessage(
              l,
            ) ||
            s.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.medianotify ||
            d
          ? e.SendNow
          : c(r)
            ? u(r, i)
            : e.AggregateDeliveryReceipt;
    }
    function u(t, n) {
      return t.result === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        !n &&
        o("WAWebMessageQueueImpl").isOneQueueAdoptionEnabled()
        ? e.AggregateRetryReceipt
        : e.SendNow;
    }
    function c(e) {
      return (
        e.result !== o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
        e.result !==
          o("WAWebHandleMsgTypes").E2EProcessResult.SIGNAL_OLD_COUNTER_ERROR
      );
    }
    ((l.IncomingMsgReceiptPlan = e), (l.getIncomingMsgReceiptPlan = s));
  },
  98,
);
