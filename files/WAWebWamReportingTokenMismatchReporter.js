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
        n,
        r = e.groupHistoryBundleMessageId,
        a = e.isPartOfGroupHistory,
        i = e.msg,
        l = e.reason,
        s = e.rejected,
        u = e.reportingTokenVersion,
        c = e.senderOverride,
        d = e.validationPolicy,
        m =
          (t = c != null ? c : i.senderWithDevice) != null
            ? t
            : o("WAWebMsgGetters").getSender(i),
        p =
          d != null
            ? d
            : (n = i.reportingTokenInfo) == null
              ? void 0
              : n.validationPolicy,
        _ = p != null ? p : void 0;
      new (o(
        "WAWebReportingTokenValidationFailureWamEvent",
      ).ReportingTokenValidationFailureWamEvent)({
        editType: o("WAWebMsgGetters").getWamEditType(i),
        messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(i),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(i),
        reportingTokenValidationFailureReason: l,
        isLid: o("WAWebMsgKeyUtils").isLidMsgKey(
          i.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        isMessageRetry: i.isRetry === !0,
        offline: i.isOffline === !0,
        reportingTokenVersion: u != null ? u : void 0,
        messageIsForward: o("WAWebMsgGetters").getIsForwarded(i),
        isSecretEncryptedMsg:
          i.kind === o("WAWebMsgType").MsgKind.CommentEncrypted,
        isPartOfGroupHistory: a,
        validationPolicy: _,
        rejected: s,
      }).commit();
      var f = {
        clientMessageId: i.id.id,
        e2eReceiverType: o("WAWebWamEnumDeviceType").DEVICE_TYPE.COMPANION,
        editType: o("WAWebMsgGetters").getWamEditType(i),
        messageMediaType: o("WAWebWamMsgUtils").getWamMediaType(i),
        messageType: o("WAWebWamMsgUtils").getWamMessageType(i),
        reportingTokenValidationFailureReason: l,
        isLid: o("WAWebMsgKeyUtils").isLidMsgKey(
          i.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        isMessageRetry: i.isRetry === !0,
        offline: i.isOffline === !0,
        reportingTokenVersion: u != null ? u : void 0,
        messageIsForward: o("WAWebMsgGetters").getIsForwarded(i),
        isSecretEncryptedMsg:
          i.kind === o("WAWebMsgType").MsgKind.CommentEncrypted,
        groupHistoryBundleMessageId: r,
        validationPolicy: _,
        rejected: s,
      };
      if (m != null) {
        f.senderJid = m.toString();
        var g = o("WAWebWamMsgUtils").getWamE2eSenderType(m);
        g != null && (f.e2eSenderType = g);
      }
      new (o(
        "WAWebReportingTokenValidationFailureSenderWamEvent",
      ).ReportingTokenValidationFailureSenderWamEvent)(f).commit();
    }
    l.logReportingTokenValidationEvent = e;
  },
  98,
);
