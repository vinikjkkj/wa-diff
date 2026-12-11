__d(
  "WAWebScheduledMsgUnscheduleDirectSend",
  [
    "WALogger",
    "WAWebEncryptAndSendGroupMsg",
    "WAWebGenerateProtocolUnscheduleMessageProto",
    "WAWebMessageSendReporter",
    "WAWebMessageSendWamEvent",
    "WAWebSendUserMsgJob",
    "WAWebWamEnumEditType",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageSendResultType",
    "WAWebWamEnumRevokeType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t) {
      var n = t.chatWid,
        a = t.metricReporter,
        i = t.msgRecord,
        l = t.originalMsgKey,
        c = t.revealKeyId,
        m = l.id;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            '[scheduled_msg][unschedule] send edit="7" ',
            "",
          ])),
        m,
      );
      var p = o(
          "WAWebGenerateProtocolUnscheduleMessageProto",
        ).buildProtocolUnscheduleMessage(l),
        _ = n.isGroup(),
        f = { kind: "unschedule", revealKeyId: c },
        g = new (o("WAWebMessageSendWamEvent").MessageSendWamEvent)({
          messageType:
            o("WAWebWamMsgUtils").getWamMessageTypeForScheduledMsg(n),
          messageMediaType: o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE,
          isScheduled: !0,
          messageIsRevoke: !0,
          revokeType: o("WAWebWamEnumRevokeType").REVOKE_TYPE.SENDER,
          editType: o("WAWebWamEnumEditType").EDIT_TYPE.SENDER_REVOKE,
          e2eBackfill: !1,
        }),
        h;
      try {
        _
          ? (h = await o("WAWebEncryptAndSendGroupMsg").encryptAndSendGroupMsg({
              msgRecord: i,
              msgProtobuf: p,
              metricReporter: a,
              scheduledMsgMetadata: f,
            }))
          : (h = await o("WAWebSendUserMsgJob").encryptAndSendUserMsg({
              msgRecord: i,
              msgProtobuf: p,
              metricReporter: a,
              chatId: n,
              scheduledMsgMetadata: f,
            }));
      } catch (e) {
        var y = r("getErrorSafe")(e);
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[scheduled_msg][unschedule] send failed for ",
                  "",
                ])),
              m,
            )
            .catching(y)
            .sendLogs("scheduled-msg-unschedule-send-failed"),
          d(g, !1),
          y
        );
      }
      (d(g, h.error == null),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[scheduled_msg][unschedule] ACKed ",
              "",
            ])),
          m,
        ));
    }
    function d(e, t) {
      e.messageSendResult = t
        ? o("WAWebWamEnumMessageSendResultType").MESSAGE_SEND_RESULT_TYPE.OK
        : o("WAWebWamEnumMessageSendResultType").MESSAGE_SEND_RESULT_TYPE
            .ERROR_UNKNOWN;
      var n = !t;
      ((e.messageSendResultIsTerminal = n),
        e.markMessageSendT(),
        e.commit(),
        o("WAWebMessageSendReporter").postRelatedMessageSendEvents(e, n));
    }
    l.sendUnscheduleStanza = c;
  },
  98,
);
