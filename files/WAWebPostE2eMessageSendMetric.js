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
        c = l === void 0 ? o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED : l,
        d = e.sessionScope,
        m = e.coexV2SelfHosted,
        p = e.botProfile,
        _ = new (o("WAWebE2eMessageSendWamEvent").E2eMessageSendWamEvent)({
          e2eCiphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          isLid: t.isLid(),
          retryCount: n,
          editType: c,
          isPq: a,
          botType: o("WAWebWamMsgUtils").getWamBotType({
            chatId: t,
            bizBotType: i == null ? void 0 : i.bizBotType,
            botProfile: p,
          }),
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(d),
        }),
        f = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(t);
      f != null && (_.e2eDestination = f);
      var g = u(t, m);
      g != null && (_.e2eReceiverDeviceType = g);
      var h = s(t, m);
      return (
        h != null && (_.encryptionType = h),
        r != null &&
          (_.e2eCiphertextType = o(
            "WAWebBackendJobsCommon",
          ).getMetricE2eCiphertextType(r)),
        i &&
          ((_.messageMediaType = o("WAWebWamMsgUtils").getWamMediaType(i)),
          t.isBot() &&
            (i.id.remote.isBot()
              ? (_.agentEngagementType = o(
                  "WAWebWamEnumAgentEngagementEnumType",
                ).AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT)
              : (_.agentEngagementType = o(
                  "WAWebWamEnumAgentEngagementEnumType",
                ).AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED))),
        _
      );
    }
    function s(e, t) {
      if (e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID))
        return t === !0
          ? o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE
              .SELF_COEX_V2
          : o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.COEX_V2;
      if (e.isHosted())
        return o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE.COEX;
    }
    function u(e, t) {
      return e.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
        ? t === !0
          ? o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.MY_COEX_V2
          : o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE.OTHER_COEX_V2
        : o("WAWebWamMsgUtils").getWamE2eSenderType(e);
    }
    function c(t) {
      var n = e(t);
      ((n.e2eSuccessful = !0), n.commit());
    }
    function d(t) {
      var n = e(t);
      ((n.e2eSuccessful = !1), (n.weight = 1), n.commit());
    }
    ((l.postSuccessDirectE2eMessageSendMetric = c),
      (l.postFailureDirectE2eMessageSendMetric = d));
  },
  98,
);
