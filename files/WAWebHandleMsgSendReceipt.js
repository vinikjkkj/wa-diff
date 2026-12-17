__d(
  "WAWebHandleMsgSendReceipt",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebCoexV2GatingUtils",
    "WAWebCoexV2ReceiptRecipient",
    "WAWebCoexV2SendReceipt",
    "WAWebCreateNackFromStanza",
    "WAWebDeliveryReceiptClassUtils",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgSendAck",
    "WAWebHandleMsgTypes",
    "WAWebMsgProcessingApiUtils",
    "WAWebPostMessageHighRetryCountMetric",
    "WAWebSendDeliveryReceiptJob",
    "WAWebSendReceiptJobCommon",
    "WAWebSendRetryReceiptJob",
    "WAWebSessionScopeWamUtils",
    "WAWebUserUtils",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(t, n, a, i) {
      var l;
      o("WALogger").LOG(
        e || (e = babelHelpers.taggedTemplateLiteralLoose(["sendReceipt"])),
      );
      var m = t.externalId,
        h = n.rawTs,
        y = n.type,
        C = o("WAWebMsgProcessingApiUtils").getFrom(t),
        b = f(t),
        v =
          t.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT
            ? null
            : (l = t.preMatChat) != null
              ? l
              : t.author,
        S = t.category === o("WAWebHandleMsgCommon").MSG_CATEGORY.peer,
        R = !t.chat.isBot() && t.author.isBot(),
        L =
          o("WAWebDeliveryReceiptClassUtils").getDeliveryReceiptClass(C, n) !=
          null,
        E = n.isStatusStanza === !0 ? "status" : void 0,
        k = function () {
          o("WAWebHandleMsgSendAck").sendAck({
            externalId: m,
            from: C,
            participant: v,
            stanzaClass: E,
            type: y,
          });
        },
        I = function (t, n) {
          if ((i == null ? void 0 : i.canNack) === !1) {
            k();
            return;
          }
          o("WAWebHandleMsgSendAck").sendNack(m, C, y, v, t, n, E);
        };
      if (a.result == null)
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  'sendReceipt: invalid e2eProcessResult "',
                  '"',
                ])),
              a.result,
            )
            .sendLogs("send-receipt-missing-e2e-process-result"),
          k()
        );
      var T = g(a);
      async function D(e) {
        var t = e.errorReason,
          a = e.label,
          i = e.send;
        try {
          await i(
            m,
            r("nullthrows")(
              o("WAWebCoexV2ReceiptRecipient").toCoexV2ReceiptRecipient(
                r("nullthrows")(n.targetChatJid),
              ),
            ),
          );
        } catch (e) {
          (o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[coexv2] ",
                  " receipt failed, falling back to ack",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(t),
            k());
        }
      }
      e: {
        if (
          a.result === o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS ||
          a.result ===
            o("WAWebHandleMsgTypes").E2EProcessResult.SIGNAL_OLD_COUNTER_ERROR
        ) {
          if (p(t)) {
            await D({
              errorReason: "coexv2-sender-receipt-error",
              label: "sender",
              send: o("WAWebCoexV2SendReceipt").sendCoexV2SenderReceipt,
            });
            return;
          }
          if (_(t)) {
            await D({
              errorReason: "coexv2-delivery-receipt-error",
              label: "delivery",
              send: o("WAWebCoexV2SendReceipt").sendCoexV2DeliveryReceipt,
            });
            return;
          }
          if (
            R &&
            (i == null ? void 0 : i.sendsGroupAgentDeliveryReceipt) !== !0
          ) {
            var x, $, P;
            return (
              t.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT
                ? ((x = t.author), ($ = t.chat))
                : ((x = t.chat), (P = t.author)),
              o("WAWebSendReceiptJobCommon").sendBotInvokeResponseAcks({
                messageIds: [m],
                participant: P,
                recipient: $,
                to: x,
              })
            );
          } else if (
            n.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.medianotify
          )
            return k();
          return o(
            "WAWebSendDeliveryReceiptJob",
          ).sendDeliveryReceiptsAfterDecryption({
            isPeerMsg: S,
            isStatusContext: L,
            msgId: m,
            participant: v,
            receiptModeBitmask: T,
            recipient: b,
            response: a,
            sendsGroupAgentDeliveryReceipt:
              (i == null ? void 0 : i.sendsGroupAgentDeliveryReceipt) === !0,
            to: C,
          });
        }
        if (
          a.result === o("WAWebHandleMsgTypes").E2EProcessResult.HSM_MISMATCH
        ) {
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  'sendReceipt: HSM mismatch, no receipt sent for "',
                  '"',
                ])),
              m,
            )
            .sendLogs("send-receipt-skipping-hsm-mismatch-result");
          return;
        }
        if (a.result === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY) {
          var N = a.retryCount == null ? 1 : a.retryCount + 1,
            M = a.failedEnc;
          (await o("WAWebSendRetryReceiptJob").sendRetryReceipt({
            retryCount: N,
            to: C,
            participant: v,
            recipient: b,
            externalId: m,
            rawTs: h,
            isPeer: S,
            retryReason: a.retryReason,
            isStateless: (C == null ? void 0 : C.isHosted()) === !0,
            receiptModeBitmask: T,
            failedEncType: a.failedEncType,
            omitKeys: i == null ? void 0 : i.omitKeys,
            onStanzaDispatched: i == null ? void 0 : i.onRetryStanzaDispatched,
          }),
            o(
              "WAWebPostMessageHighRetryCountMetric",
            ).maybePostMessageHighRetryCountMetric({
              isPq:
                (M == null ? void 0 : M.sessionType) != null
                  ? M.sessionType === "pq"
                  : void 0,
              msgInfo: t,
              retryCount: N,
              sessionScope:
                M != null
                  ? o("WAWebSessionScopeWamUtils").getIncomingSkdmSessionScope({
                      from: C,
                      isGroupStatus: n.isGroupStatus,
                      isSkdm: n.isSkdm,
                      metaSessionScope: n.metaSessionScope,
                    })
                  : void 0,
            }));
          return;
        }
        if (
          a.result === o("WAWebHandleMsgTypes").E2EProcessResult.BACKFILL ||
          a.result ===
            o("WAWebHandleMsgTypes").E2EProcessResult.APPDATA_MISMATCH
        )
          return k();
        if (
          a.result ===
          o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_VALIDATION_ERROR
        )
          return I(
            o("WAWebCreateNackFromStanza").NackReason.InvalidProtobuf,
            a.e2eFailureReason,
          );
        if (
          a.result === o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_ERROR
        ) {
          var w;
          return I(
            (w = a.nackReason) != null
              ? w
              : o("WAWebCreateNackFromStanza").NackReason.ParsingError,
            a.e2eFailureReason,
          );
        }
        if (a.result === o("WAWebHandleMsgTypes").E2EProcessResult.DEFERRED) {
          return (
            o("WALogger")
              .ERROR(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    'sendReceipt: unexpected DEFERRED result for "',
                    '"',
                  ])),
                m,
              )
              .sendLogs("send-receipt-unexpected-deferred", { sampling: 0.01 }),
            I(o("WAWebCreateNackFromStanza").NackReason.UnhandledError)
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            a.result,
        );
      }
    }
    function p(e) {
      return (
        e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT &&
        o("WAWebUserUtils").isMeAccount(e.metaFrom) &&
        o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(e.author, e.metaFrom)
      );
    }
    function _(e) {
      return (
        e.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT &&
        o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(
          e.author,
          e.metaFrom,
        ) &&
        e.metaFrom != null &&
        !o("WAWebUserUtils").isMeAccount(e.metaFrom)
      );
    }
    function f(e) {
      var t;
      if (e.type !== o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT) return null;
      if (o("WAWebUserUtils").isMeAccount(e.author)) {
        var n, r;
        return (n = (r = e.originalBotRecipient) != null ? r : e.preMatChat) !=
          null
          ? n
          : e.chat;
      }
      return o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(
        e.author,
        e.metaFrom,
      )
        ? (t = e.preMatChat) != null
          ? t
          : e.chat
        : null;
    }
    function g(e) {
      var t = 0;
      return (
        e.isOrphanAddon === !0 &&
          o("WAWebABProps").getABPropConfigValue(
            "web_send_orphan_in_receipts_enabled",
          ) &&
          (t |=
            1 << o("WAWebSendReceiptJobCommon").ReceiptModeBitPosition.ORPHAN),
        e.result === o("WAWebHandleMsgTypes").E2EProcessResult.RETRY &&
          e.placeholderCreated === !1 &&
          o("WAWebABProps").getABPropConfigValue(
            "web_send_hid_failed_decrypt_in_receipts_enabled",
          ) &&
          (t |=
            1 <<
            o("WAWebSendReceiptJobCommon").ReceiptModeBitPosition
              .HID_FAILED_DECRYPT),
        t
      );
    }
    ((l.sendReceipt = m),
      (l.isCoexV2SenderReceiptMessage = p),
      (l.isCoexV2PeerDeliveryReceiptMessage = _));
  },
  98,
);
