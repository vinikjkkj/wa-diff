__d(
  "WAWebHandleMsgProcessUtils",
  [
    "WALogger",
    "WAWebApplyBrazilPaymentStateUpdatesWithRetries",
    "WAWebBackendApi",
    "WAWebBrazilPaymentStateUpdateMsgUtils",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebDeliveryReceiptClassUtils",
    "WAWebGetMessageCache",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleMsgValidate",
    "WAWebIcdcHandlerApi",
    "WAWebKeepAndApplyBrazilPaymentStateUpdates",
    "WAWebNullFunc",
    "WAWebOfflineDeviceCache",
    "WAWebPaymentsGatingUtils",
    "WAWebSyncDeviceAdvDeviceListJob",
    "WAWebWidFactory",
    "cr:10197",
    "cr:402",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e, t, n, r) {
      r === void 0 && (r = o("WAWebGetMessageCache").getMessageCache());
      var a = t.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer,
        i = {
          externalId: e.id.id,
          from: e.from,
          author: t.author,
          receiptClass: o(
            "WAWebDeliveryReceiptClassUtils",
          ).getDeliveryReceiptClass(e.from, n),
        },
        l = a ? { msg: e } : { msg: e, receiptInfo: i };
      return { written: r.addMessages([l], !1) };
    }
    async function d(t, a, i) {
      if (
        (i === void 0 && (i = !1),
        t.offline == null &&
          o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "processDecryptedMessageProto: msgId::",
                  ", message decrypted: ",
                ])),
              t.externalId,
            )
            .tags("messaging"),
        !t.isHsm && a.highlyStructuredMessage)
      )
        throw new (o("WAWebHandleMsgCommon").HsmMismatchError)();
      var l = null;
      if (!(await o("WAWebHandleMsgValidate").isFromKnownDevice(t.author))) {
        var u = o("WAWebWidFactory").asUserWidOrThrow(t.author);
        throw (
          t.offline == null
            ? o("WAWebSyncDeviceAdvDeviceListJob").syncDeviceListJob(
                [u],
                null,
                null,
              )
            : o(
                "WAWebOfflineDeviceCache",
              ).OfflinePendingDeviceCache.addOfflinePendingDevice(
                String(u),
                null,
              ),
          new (o("WAWebHandleMsgError").UnknownDeviceMessageError)(
            "[messaging] msgId::" +
              t.externalId +
              ", processDecryptedMessageProto: reject message from unknown device",
          )
        );
      }
      var c = a.messageContextInfo;
      if (c) {
        l = t.chat.isUser()
          ? await o("WAWebIcdcHandlerApi").handleHostedIcdcMetadataInline(
              t.chat,
              t.author,
              c,
            )
          : null;
        var d =
          n("cr:402") == null
            ? void 0
            : n("cr:402").monitorAeaMessageGossip(t, c, {
                signalSaveFollows: i,
              });
        if (d != null) {
          var m = d.catch(function (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] failed to monitor message gossip",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("aea-message-gossip-fail");
          });
          t.offline != null && (await m);
        }
        o("WAWebIcdcHandlerApi").handleICDCData(
          t.author,
          t.chat.isUser() ? t.chat : null,
          c,
        );
      }
      return l;
    }
    async function m(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing;
      return r.offline != null && !i
        ? c(n, r, a, t)
        : (await o("WAWebBackendApi").frontendSendAndReceive(
            "processEphemeralSyncResponse",
            { msg: n },
          ),
          null);
    }
    async function p(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing;
      return r.offline != null && !i
        ? c(n, r, a, t)
        : (await o("WAWebBackendApi").frontendSendAndReceive(
            "processKeepInChatMessage",
            { keepInChatMessage: n, allowNotification: !0 },
          ),
          null);
    }
    async function _(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing,
        l = n;
      return r.offline != null && !i
        ? c(l, r, a, t)
        : (await o("WAWebDBProcessEditProtocolMsgs").processEditProtocolMsgs(
            [l],
            { messageWriter: t, reparsing: i, useArrivalTime: !i },
          ),
          null);
    }
    function f(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing;
      return n == null ||
        !o(
          "WAWebKeepAndApplyBrazilPaymentStateUpdates",
        ).isRoutedBrazilPaymentStateUpdateMsg(n)
        ? null
        : (o(
            "WAWebBrazilPaymentStateUpdateMsgUtils",
          ).awaitBrazilPaymentStateUpdateReceipt(n),
          r.offline != null && !i
            ? Promise.resolve(c(n, r, a, t))
            : o("WAWebKeepAndApplyBrazilPaymentStateUpdates")
                .keepAndApplyBrazilPaymentStateUpdate(n, i)
                .then(o("WAWebNullFunc").returnNull));
    }
    function g(e) {
      return h(e).catch(function (t) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[br-payment-state] could not set the update aside",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("br-payment-state-set-aside-failed"),
          { msgs: e.msgs, staged: null }
        );
      });
    }
    async function h(e) {
      var t = e.messageWriter,
        n = e.msgInfo,
        r = e.msgMeta,
        a = e.msgs,
        i = e.reparsing;
      y(n, i);
      var l =
        a.length === 1
          ? f({
              messageWriter: t,
              msg: a[0],
              msgInfo: n,
              msgMeta: r,
              reparsing: i,
            })
          : null;
      return l == null
        ? {
            msgs: [].concat(
              o(
                "WAWebBrazilPaymentStateUpdateMsgUtils",
              ).hideAwaitedBrazilPaymentReceipts(a),
            ),
            staged: null,
          }
        : { msgs: [], staged: await l };
    }
    function y(e, t) {
      (e.offline != null && !t) ||
        (o("WAWebPaymentsGatingUtils").isBrazilPaymentStateUpdateSupported() &&
          o(
            "WAWebApplyBrazilPaymentStateUpdatesWithRetries",
          ).replayPendingBrazilPaymentStateUpdates([]));
    }
    ((l.preProcessMsg = d),
      (l.processEphemeralSyncResponseMsg = m),
      (l.processKeepInChatMsg = p),
      (l.processEditProtocolMsg = _),
      (l.maybeProcessBrazilPaymentStateUpdateMsg = f),
      (l.withoutProcessedBrazilPaymentStateUpdate = g));
  },
  98,
);
