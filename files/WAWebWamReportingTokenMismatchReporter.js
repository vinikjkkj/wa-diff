__d(
  "WAWebWamReportingTokenMismatchReporter",
  [
    "WAWebMsgGetters",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebReportingTokenValidationFailureSenderWamEvent",
    "WAWebReportingTokenValidationFailureWamEvent",
    "WAWebWamEnumDeviceType",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.groupHistoryBundleMessageId,
        r = e.isPartOfGroupHistory,
        a = e.msg,
        i = e.reason,
        l = e.reportingTokenVersion,
        s = e.senderOverride,
        u =
          (t = s != null ? s : a.senderWithDevice) != null
            ? t
            : o("WAWebMsgGetters").getSender(a);
      new (o(
        "WAWebReportingTokenValidationFailureWamEvent",
      ).ReportingTokenValidationFailureWamEvent)({
        editType: o("WAWebMsgGetters").getWamEditType(a),
        messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(a),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(a),
        reportingTokenValidationFailureReason: i,
        isLid: o("WAWebMsgKeyUtils").isLidMsgKey(
          a.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        isMessageRetry: a.isRetry === !0,
        offline: a.isOffline === !0,
        reportingTokenVersion: l != null ? l : void 0,
        messageIsForward: o("WAWebMsgGetters").getIsForwarded(a),
        isSecretEncryptedMsg:
          a.kind === o("WAWebMsgType").MsgKind.CommentEncrypted,
        isPartOfGroupHistory: r,
      }).commit();
      var c = {
        clientMessageId: a.id.id,
        e2eReceiverType: o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION,
        editType: o("WAWebMsgGetters").getWamEditType(a),
        messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(a),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(a),
        reportingTokenValidationFailureReason: i,
        isLid: o("WAWebMsgKeyUtils").isLidMsgKey(
          a.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        isMessageRetry: a.isRetry === !0,
        offline: a.isOffline === !0,
        reportingTokenVersion: l != null ? l : void 0,
        messageIsForward: o("WAWebMsgGetters").getIsForwarded(a),
        isSecretEncryptedMsg:
          a.kind === o("WAWebMsgType").MsgKind.CommentEncrypted,
        groupHistoryBundleMessageId: n,
      };
      if (u != null) {
        c.senderJid = u.toString();
        var d = o("WAWebWamMsgUtils").getWamE2eSenderType(u);
        d != null && (c.e2eSenderType = d);
      }
      new (o(
        "WAWebReportingTokenValidationFailureSenderWamEvent",
      ).ReportingTokenValidationFailureSenderWamEvent)(c).commit();
    }
    l.logReportingTokenValidationEvent = e;
  },
  98,
);
