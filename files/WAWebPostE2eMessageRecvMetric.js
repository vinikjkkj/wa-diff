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
        c = o("WAWebWamMsgUtils").getWamBotTypeWid(u, i.author),
        d = await o("WAWebWamBotProfile").getWamBotProfile(c),
        m = new (o("WAWebE2eMessageRecvWamEvent").E2eMessageRecvWamEvent)({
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
            chatId: c,
            bizBotType: a == null ? void 0 : a.bizBotType,
            botProfile: d,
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
        p = o("WAWebGetMetricE2eDestination").getMetricE2eDestination(r);
      (p != null && (m.e2eDestination = p),
        o("WAWebWamMsgUtils").setWamSimpleSignal(m, i.author));
      var _ = o("WAWebCoexV2WamClassification").getRecvWamE2eClassification(
          i.author,
          r,
          i.metaFrom,
        ),
        f = _.encryptionType,
        g = o("WAWebCoexV2WamClassification").getRecvWamE2eClassification(
          i.author,
          i.author,
          i.metaFrom,
        ),
        h = g.e2eSenderType;
      if (
        (h != null && (m.e2eSenderType = h),
        f != null && (m.encryptionType = f),
        i.addressingMode != null &&
          (m.serverAddressingMode = o(
            "WAWebWamAddressingModeUtils",
          ).getWamAddressingModeFromString(i.addressingMode)),
        u.isGroup())
      ) {
        var y = await o("WAWebBackendApi").frontendSendAndReceive(
          "getGroupMetadata",
          { groupWid: u },
        );
        if (y != null) {
          m.isLid =
            (o("WAWebGroupMetadataGetters").getIsCag(y) && s) ||
            !!y.isLidAddressingMode;
          var C = o("WAWebGroupType").groupTypeToWamEnum(
            o("WAWebGroupMetadataGetters").getGroupType(y),
          );
          m.typeOfGroup = C;
          var b = o(
            "WAWebWamAddressingModeUtils",
          ).getAddressingModeMetricsFromGroupMetadata(y);
          b != null && (m.localAddressingMode = b);
        }
      } else
        u.isBroadcast() ? (m.isLid = i.author.isLid()) : (m.isLid = u.isLid());
      return (
        i.author.isBot() &&
          !o("WAWebCoexV2GatingUtils").isCoexV2RelayMessage(
            i.author,
            i.metaFrom,
          ) &&
          (i.chat.isBot()
            ? (m.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.DIRECT_CHAT)
            : (m.agentEngagementType = o(
                "WAWebWamEnumAgentEngagementEnumType",
              ).AGENT_ENGAGEMENT_ENUM_TYPE.INVOKED)),
        m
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
    ((l.postSuccessE2eMessageRecvMetric = s),
      (l.postFailureE2eMessageRecvMetric = u));
  },
  98,
);
