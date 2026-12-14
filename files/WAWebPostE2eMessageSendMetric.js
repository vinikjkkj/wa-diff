__d(
  "WAWebPostE2eMessageSendMetric",
  [
    "WAWebBackendJobsCommon",
    "WAWebCoexV2BotWid",
    "WAWebE2eMessageSendWamEvent",
    "WAWebGetMetricE2eDestination",
    "WAWebSessionScopeWamUtils",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamEnumE2eDeviceType",
    "WAWebWamEnumEditType",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.to,
        n = e.retryCount,
        r = e.type,
        a = e.isPq,
        i = e.msg,
        l = e.editType,
        d = l === void 0 ? o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED : l,
        m = e.sessionScope,
        p = e.coexV2SelfHosted,
        _ = e.botProfile,
        f = e.e2eFailureReason,
        g = e.receiverDevice,
        h = g === void 0 ? t : g,
        y = new (o("WAWebE2eMessageSendWamEvent").E2eMessageSendWamEvent)({
          e2eCiphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          isLid: t.isLid(),
          retryCount: n,
          editType: d,
          isPq: a,
          botType: o("WAWebWamMsgUtils").getWamBotType({
            chatId: t,
            bizBotType: i == null ? void 0 : i.bizBotType,
            botProfile: _,
          }),
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(m),
        }),
        C = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(s(t, i));
      (C != null && (y.e2eDestination = C),
        o("WAWebWamMsgUtils").setWamSimpleSignal(y, h));
      var b = c(h, p);
      b != null && (y.e2eReceiverDeviceType = b);
      var v = u(t, p, i == null ? void 0 : i.id.remote);
      return (
        v != null && (y.encryptionType = v),
        r != null &&
          (y.e2eCiphertextType = o(
            "WAWebBackendJobsCommon",
          ).getMetricE2eCiphertextType(r)),
        f != null && (y.e2eFailureReason = f),
        i &&
          ((y.messageMediaType = o("WAWebWamMsgUtils").getWamMediaType(i)),
          t.isBot() &&
            (i.id.remote.isBot()
              ? (y.agentEngagementType = o(
                  "WAWebWamEnumAgentEngagementEnumType",
                ).AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT)
              : (y.agentEngagementType = o(
                  "WAWebWamEnumAgentEngagementEnumType",
                ).AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED))),
        y
      );
    }
    function s(e, t) {
      var n = t == null ? void 0 : t.id.remote;
      return e.isBot() && n != null && n.isGroup() ? n : e;
    }
    function u(e, t, n) {
      return e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
        ? t === !0
          ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
              .SELF_COEX_V2
          : o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.COEX_V2
        : e.isHosted()
          ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.COEX
          : o("WAWebWamMsgUtils").getWamBotChatEncryptionType(n);
    }
    function c(e, t) {
      return e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
        ? t === !0
          ? o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.MY_COEX_V2
          : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.OTHER_COEX_V2
        : o("WAWebWamMsgUtils").getWamE2eSenderType(e);
    }
    function d(t) {
      var n = e(t);
      ((n.e2eSuccessful = !0), n.commit());
    }
    function m(t) {
      var n = e(t);
      ((n.e2eSuccessful = !1), (n.weight = 1), n.commit());
    }
    ((l.postSuccessDirectE2eMessageSendMetric = d),
      (l.postFailureDirectE2eMessageSendMetric = m));
  },
  98,
);
