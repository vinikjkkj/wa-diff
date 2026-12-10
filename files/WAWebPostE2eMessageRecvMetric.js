__d(
  "WAWebPostE2eMessageRecvMetric",
  [
    "WAWebBackendApi",
    "WAWebBackendJobsCommon",
    "WAWebCoexV2GatingUtils",
    "WAWebCoexV2WamClassification",
    "WAWebE2eMessageRecvWamEvent",
    "WAWebGetMetricE2eDestination",
    "WAWebGroupMetadataGetters",
    "WAWebGroupType",
    "WAWebHandleMsgCommon",
    "WAWebSessionScopeWamUtils",
    "WAWebWamAddressingModeUtils",
    "WAWebWamBotProfile",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamMsgUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.e2eFailureReason,
        n = e.enc,
        r = e.from,
        a = e.msgBotInfo,
        i = e.msgInfo,
        l = e.msgMeta,
        s = l.type === o("WAWebHandleMsgCommon").STANZA_MSG_TYPES.reaction,
        u = i.chat,
        m = o("WAWebWamMsgUtils").getWamBotTypeWid(u, i.author),
        p = await o("WAWebWamBotProfile").getWamBotProfile(m),
        _ = new (o("WAWebE2eMessageRecvWamEvent").E2eMessageRecvWamEvent)({
          e2eCiphertextType: o(
            "WAWebBackendJobsCommon",
          ).getMetricE2eCiphertextType(n.e2eType),
          e2eCiphertextVersion: o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION,
          e2eFailureReason: t != null ? t : void 0,
          e2eSuccessful: !1,
          messageMediaType: o("WAWebBackendJobsCommon").getMetricMediaType({
            encMediaType: n.encMediaType,
            msgType: l.type,
            msgPollType: l.pollType,
          }),
          retryCount: n.retryCount,
          editType: o("WAWebBackendJobsCommon").getMetricEditType(i.edit),
          isPq: n.sessionType === "pq" ? !0 : void 0,
          botType: o("WAWebWamMsgUtils").getWamBotType({
            chatId: m,
            bizBotType: a == null ? void 0 : a.bizBotType,
            botProfile: p,
          }),
          sessionScope: o("WAWebSessionScopeWamUtils").sessionScopeToWamType(
            o("WAWebSessionScopeWamUtils").getIncomingSkdmSessionScope({
              from: r,
              isGroupStatus: l.isGroupStatus,
              isSkdm: l.isSkdm,
              metaSessionScope: l.metaSessionScope,
            }),
          ),
        }),
        f = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(r);
      (f != null && (_.e2eDestination = f),
        o("WAWebWamMsgUtils").setWamSimpleSignal(_, i.author));
      var g = c(i, r),
        h = o("WAWebCoexV2WamClassification").getRecvWamE2eClassification(
          i.author,
          i.author,
          i.metaFrom,
        ),
        y = h.e2eSenderType;
      if (
        (y != null && (_.e2eSenderType = y),
        g != null && (_.encryptionType = g),
        i.addressingMode != null &&
          (_.serverAddressingMode = o(
            "WAWebWamAddressingModeUtils",
          ).getWamAddressingModeFromString(i.addressingMode)),
        u.isGroup())
      ) {
        var C = await o("WAWebBackendApi").frontendSendAndReceive(
          "getGroupMetadata",
          { groupWid: u },
        );
        if (C != null) {
          _.isLid =
            (o("WAWebGroupMetadataGetters").getIsCag(C) && s) ||
            !!C.isLidAddressingMode;
          var b = o("WAWebGroupType").groupTypeToWamEnum(
            o("WAWebGroupMetadataGetters").getGroupType(C),
          );
          _.typeOfGroup = b;
          var v = o(
            "WAWebWamAddressingModeUtils",
          ).getAddressingModeMetricsFromGroupMetadata(C);
          (v != null && (_.localAddressingMode = v), d(_, u, C));
        }
      } else
        u.isBroadcast() ? (_.isLid = i.author.isLid()) : (_.isLid = u.isLid());
      return (
        i.author.isBot() &&
          !o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(
            i.author,
            i.metaFrom,
          ) &&
          (i.chat.isBot()
            ? (_.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT)
            : (_.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED)),
        _
      );
    }
    async function s(t) {
      var n = await e(t);
      ((n.e2eSuccessful = !0), (n.weight = 1e3), n.commit());
    }
    async function u(t) {
      var n = await e(t);
      ((n.e2eSuccessful = !1), (n.weight = 1), n.commit());
    }
    function c(e, t) {
      var n;
      return (n = o("WAWebCoexV2WamClassification").getRecvWamE2eClassification(
        e.author,
        t,
        e.metaFrom,
      ).encryptionType) != null
        ? n
        : o("WAWebWamMsgUtils").getWamBotChatEncryptionType(e.chat);
    }
    function d(e, t, n) {
      var r = o("WAWebWamMsgUtils").getWamBotChatEncryptionType(t, n);
      r != null && (e.encryptionType = r);
    }
    ((l.postSuccessE2eMessageRecvMetric = s),
      (l.postFailureE2eMessageRecvMetric = u));
  },
  98,
);
