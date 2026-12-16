__d(
  "WAWebAiResponseUserJourneyMsgUtils",
  [
    "WAWebAiThreadTypeUtils",
    "WAWebBotUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebWamEnumAiResponseUserJourneyThreadType",
    "WAWebWamEnumBotMessageResponseType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e != null && e > 0 ? e : t;
    }
    function s(e) {
      var t;
      return (
        o("WAWebMsgGetters").getIsMetaBotResponse(e) &&
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        e.isForwarded !== !0 &&
        e.forwardedAiBotMessageInfo == null &&
        ((t = e.aiThreadInfo) == null ? void 0 : t.aiThreadType) !==
          o("WAWebAiThreadTypeUtils").AiThreadType.Incognito
      );
    }
    function u(e) {
      return (
        e.activeBotMsgStreamingInProgress !== !0 &&
        (e.botEditType == null ||
          o("WAWebBotUtils").isFinalBotEditType(e.botEditType))
      );
    }
    function c(e) {
      var t;
      return e.botGroupParticipant != null
        ? e.botGroupParticipant
        : ((t = e.author) == null ? void 0 : t.isBot()) === !0
          ? e.author
          : o("WAWebMsgGetters").getSender(e);
    }
    function d(e) {
      var t,
        n = e.botResponseId;
      if (n != null && n !== "") return n;
      var r = (t = e.unifiedResponse) == null ? void 0 : t.response_id;
      return r != null && r !== "" ? r : null;
    }
    function m(e) {
      return e.botPluginSearchProvider != null
        ? o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
            .SEARCH
        : o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
            .NON_SEARCH;
    }
    function p(e, t) {
      return _(e.id.remote, t);
    }
    function _(e, t) {
      return e.isGroup()
        ? o("WAWebWamEnumAiResponseUserJourneyThreadType")
            .AI_RESPONSE_USER_JOURNEY_THREAD_TYPE.GROUP_CHAT
        : t != null || o("WAWebBotUtils").isAnyMetaAiBot(e)
          ? o("WAWebWamEnumAiResponseUserJourneyThreadType")
              .AI_RESPONSE_USER_JOURNEY_THREAD_TYPE.META_AI
          : o("WAWebWamEnumAiResponseUserJourneyThreadType")
              .AI_RESPONSE_USER_JOURNEY_THREAD_TYPE.P2P_THREAD;
    }
    ((l.resolveGroupParticipantCount = e),
      (l.isEligibleBotResponseForJourneyLogging = s),
      (l.isFinalBotResponse = u),
      (l.getRespondingBotWid = c),
      (l.getBotResponseId = d),
      (l.getBotMessageResponseType = m),
      (l.getAiResponseThreadType = p),
      (l.getAiResponseChatThreadType = _));
  },
  98,
);
