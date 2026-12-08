__d(
  "WAWebSendDeliveryReceiptJob",
  [
    "WADeprecatedSendIq",
    "WAJids",
    "WALogger",
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebOnlineDanglingReceipts",
    "WAWebSelfLidReceiptUtils",
    "WAWebSendReceiptJobCommon",
    "WAWebUserUtils",
    "WAWebWidToJid",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = t.isPeerMsg,
        a = t.isStatusContext,
        i = t.msgId,
        l = t.participant,
        s = t.receiptModeBitmask,
        c = s === void 0 ? 0 : s,
        d = t.recipient,
        m = t.response,
        p = t.sendsGroupAgentDeliveryReceipt,
        _ = p === void 0 ? !1 : p,
        f = t.to,
        g =
          (f.isUser() && o("WAWebUserUtils").isMeAccount(f)) ||
          (l != null && o("WAWebUserUtils").isMeAccount(l)),
        h = m.hasInactiveMsg === !0 && !g,
        y = !h;
      u({
        externalId: i,
        isActiveReceipt: y,
        isFromPeer: g,
        isPeerMsg: n,
        isStatusContext: a === !0,
        participant: l,
        recipient: d,
        sendsGroupAgentDeliveryReceipt: _,
        to: f,
        receiptModeBitmask: c,
      }).catch(function (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "sendDeliveryReceipt failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("send-delivery-receipt-error", { sampling: 0.01 });
      });
    }
    async function u(e) {
      var t = e.externalId,
        n = e.isActiveReceipt,
        r = e.isFromPeer,
        a = e.isPeerMsg,
        i = e.isStatusContext,
        l = e.participant,
        s = e.receiptModeBitmask,
        u = e.recipient,
        c = e.sendsGroupAgentDeliveryReceipt,
        d = e.to,
        m = o("WAWap").DROP_ATTR;
      a
        ? (m = o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.PEER_MSG)
        : r
          ? (m = o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.SENDER)
          : n || (m = o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.INACTIVE);
      var p = i ? "status" : void 0,
        _ = p != null ? o("WAWap").CUSTOM_STRING(p) : o("WAWap").DROP_ATTR,
        f = !a && r ? u : null,
        g = o("WAWebSelfLidReceiptUtils").resolveSelfLidReceiptWids(d, f),
        h = g.recipient,
        y = g.to,
        C = o("WAJids").extractJidFromJidWithType(
          o("WAWebWidToJid").widToJidWithType(y),
        ),
        b =
          m === o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.SENDER ||
          m === o("WAWebSendReceiptJobCommon").RECEIPT_TYPE.PEER_MSG,
        v = b ? null : o("WAWebSendReceiptJobCommon").genReceiptMetaModeNode(s),
        S = o("WAWap").wap(
          "receipt",
          {
            id: o("WAWap").CUSTOM_STRING(t),
            to: o("WAWap").JID(C),
            participant:
              (d.isGroup() || d.isBroadcast()) && l
                ? o("WAWebCommsWapMd").DEVICE_JID(l)
                : o("WAWap").DROP_ATTR,
            recipient: h
              ? o("WAWebCommsWapMd").USER_JID(h)
              : o("WAWap").DROP_ATTR,
            type: m,
            class: _,
          },
          v,
        );
      (o("WAWebOnlineDanglingReceipts").addOnlineDanglingReceipts({
        author: l || d,
        externalId: t,
        from: d,
        options: { sendsGroupAgentDeliveryReceipt: c },
        receiptClass: p,
      }),
        o("WADeprecatedSendIq").deprecatedCastStanza(S));
    }
    l.sendDeliveryReceiptsAfterDecryption = s;
  },
  98,
);
