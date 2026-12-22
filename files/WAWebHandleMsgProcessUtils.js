__d(
  "WAWebHandleMsgProcessUtils",
  [
    "WALogger",
    "WAWebAeaModuleLoadObserver",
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
    var e,
      s,
      u,
      c = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "GossipMonitor",
        function () {
          return n("cr:402");
        },
      );
    function d(e, t, n, r) {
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
    async function m(t, n, a) {
      if (
        (a === void 0 && (a = !1),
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
        !t.isHsm && n.highlyStructuredMessage)
      )
        throw new (o("WAWebHandleMsgCommon").HsmMismatchError)();
      var i = null;
      if (!(await o("WAWebHandleMsgValidate").isFromKnownDevice(t.author))) {
        var l = o("WAWebWidFactory").asUserWidOrThrow(t.author);
        throw (
          t.offline == null
            ? o("WAWebSyncDeviceAdvDeviceListJob").syncDeviceListJob(
                [l],
                null,
                null,
              )
            : o(
                "WAWebOfflineDeviceCache",
              ).OfflinePendingDeviceCache.addOfflinePendingDevice(
                String(l),
                null,
              ),
          new (o("WAWebHandleMsgError").UnknownDeviceMessageError)(
            "[messaging] msgId::" +
              t.externalId +
              ", processDecryptedMessageProto: reject message from unknown device",
          )
        );
      }
      var u = n.messageContextInfo;
      if (u) {
        var d;
        i = t.chat.isUser()
          ? await o("WAWebIcdcHandlerApi").handleHostedIcdcMetadataInline(
              t.chat,
              t.author,
              u,
            )
          : null;
        var m =
          (d = c()) == null
            ? void 0
            : d.monitorAeaMessageGossip(t, u, { signalSaveFollows: a });
        if (m != null) {
          var p = m.catch(function (e) {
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
          t.offline != null && (await p);
        }
        o("WAWebIcdcHandlerApi").handleICDCData(
          t.author,
          t.chat.isUser() ? t.chat : null,
          u,
        );
      }
      return i;
    }
    async function p(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing;
      return r.offline != null && !i
        ? d(n, r, a, t)
        : (await o("WAWebBackendApi").frontendSendAndReceive(
            "processEphemeralSyncResponse",
            { msg: n },
          ),
          null);
    }
    async function _(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing;
      return r.offline != null && !i
        ? d(n, r, a, t)
        : (await o("WAWebBackendApi").frontendSendAndReceive(
            "processKeepInChatMessage",
            { keepInChatMessage: n, allowNotification: !0 },
          ),
          null);
    }
    async function f(e) {
      var t = e.messageWriter,
        n = e.msg,
        r = e.msgInfo,
        a = e.msgMeta,
        i = e.reparsing,
        l = n;
      return r.offline != null && !i
        ? d(l, r, a, t)
        : (await o("WAWebDBProcessEditProtocolMsgs").processEditProtocolMsgs(
            [l],
            { messageWriter: t, reparsing: i, useArrivalTime: !i },
          ),
          null);
    }
    function g(e) {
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
            ? Promise.resolve(d(n, r, a, t))
            : o("WAWebKeepAndApplyBrazilPaymentStateUpdates")
                .keepAndApplyBrazilPaymentStateUpdate(n, i)
                .then(o("WAWebNullFunc").returnNull));
    }
    function h(e) {
      return y(e).catch(function (t) {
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
    async function y(e) {
      var t = e.messageWriter,
        n = e.msgInfo,
        r = e.msgMeta,
        a = e.msgs,
        i = e.reparsing;
      C(n, i);
      var l =
        a.length === 1
          ? g({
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
    function C(e, t) {
      (e.offline != null && !t) ||
        (o("WAWebPaymentsGatingUtils").isBrazilPaymentStateUpdateSupported() &&
          o(
            "WAWebApplyBrazilPaymentStateUpdatesWithRetries",
          ).replayPendingBrazilPaymentStateUpdates([]));
    }
    ((l.preProcessMsg = m),
      (l.processEphemeralSyncResponseMsg = p),
      (l.processKeepInChatMsg = _),
      (l.processEditProtocolMsg = f),
      (l.maybeProcessBrazilPaymentStateUpdateMsg = g),
      (l.withoutProcessedBrazilPaymentStateUpdate = h));
  },
  98,
);
