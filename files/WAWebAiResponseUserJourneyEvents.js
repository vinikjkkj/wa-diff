__d(
  "WAWebAiResponseUserJourneyEvents",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyGenaiWamEvent",
    "WAWebAiResponseUserJourneyWamEvent",
    "WAWebGetSharedSessionId",
    "WAWebWamEnumBotMessageResponseType",
    "WAWebWamEnumBotMessageTypes",
    "WAWebWamEnumMediaType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t) {
      var n = t.responses,
        a = n.length === 1 ? n[0] : null,
        i = n.filter(function (e) {
          var t = e.responseType;
          return (
            t ===
            o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
              .SEARCH
          );
        }).length,
        l = n.length - i;
      try {
        var s, u, c, d, _, f, g, h, y, C, b, v;
        return (
          new (o(
            "WAWebAiResponseUserJourneyWamEvent",
          ).AiResponseUserJourneyWamEvent)({
            aiMessageMediaType: a == null ? void 0 : a.mediaType,
            aiResponseActionType: t.actionType,
            aiResponseMediaTypeCnts: p(n),
            aiSessionId: (s = t.aiSessionId) != null ? s : void 0,
            appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
            botEntryPointOrigin:
              (u = t.botEntryPointOrigin) != null ? u : void 0,
            botMessageResponseType: m(i, l),
            botMessageType: o("WAWebWamEnumBotMessageTypes").BOT_MESSAGE_TYPES
              .BOT_RESPONSE,
            botResponseCnt: n.length,
            conversationThreadId:
              (c = t.conversationThreadId) != null ? c : void 0,
            currentGroupSize: (d = t.currentGroupSize) != null ? d : void 0,
            currentThreadType: t.currentThreadType,
            destinationGroupSize:
              (_ = t.destinationGroupSize) != null ? _ : void 0,
            destinationThreadType:
              (f = t.destinationThreadType) != null ? f : void 0,
            directForwardedResponseCnt: n.filter(function (e) {
              var t = e.forwardScore;
              return t === 1;
            }).length,
            directResponseCnt: n.filter(function (e) {
              var t = e.forwardScore;
              return t === 0;
            }).length,
            forwardScore:
              (g = (h = n[0]) == null ? void 0 : h.forwardScore) != null
                ? g
                : 0,
            isCanonicalThread: (y = t.isCanonicalThread) != null ? y : void 0,
            messageKeyHash: (C = t.messageKeyHash) != null ? C : void 0,
            metaAiConversationThreadId:
              (b = t.metaAiConversationThreadId) != null ? b : void 0,
            nonSearchCnt: l,
            rawBotEntryPoint: (v = t.rawBotEntryPoint) != null ? v : void 0,
            searchCnt: i,
            secondaryForwardedResponseCnt: n.filter(function (e) {
              var t = e.forwardScore;
              return t > 1;
            }).length,
            userPromptCnt: 0,
          }).commit(),
          !0
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] failed to log the journey event",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("ai-response-user-journey-event-log-failed"),
          !1
        );
      }
    }
    function c(e) {
      var t = e.responses.length,
        n = !1;
      for (var r of e.responses) {
        var o = r.botResponseId;
        if (o != null && o !== "") {
          var a = d({
            actionType: e.actionType,
            botResponseCnt: t,
            botResponseId: o,
          });
          n = n || a;
        }
      }
      return n;
    }
    function d(e) {
      var t = e.actionType,
        n = e.botResponseCnt,
        a = e.botResponseId;
      try {
        return (
          new (o(
            "WAWebAiResponseUserJourneyGenaiWamEvent",
          ).AiResponseUserJourneyGenaiWamEvent)({
            aiResponseActionType: t,
            botResponseCnt: n,
            botResponseId: a,
          }).commit(),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] failed to log GenAI companion",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("ai-response-user-journey-genai-log-failed"),
          !1
        );
      }
    }
    function m(e, t) {
      return e > 0 && t > 0
        ? o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
            .MULTIPLE_RESPONSE_TYPES
        : e > 0
          ? o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
              .SEARCH
          : o("WAWebWamEnumBotMessageResponseType").BOT_MESSAGE_RESPONSE_TYPE
              .NON_SEARCH;
    }
    function p(e) {
      var t = new Map();
      for (var n of e) {
        var r,
          o = n.mediaType,
          a = _(o);
        t.set(a, ((r = t.get(a)) != null ? r : 0) + 1);
      }
      return JSON.stringify(Object.fromEntries(t));
    }
    function _(e) {
      return e === o("WAWebWamEnumMediaType").MEDIA_TYPE.GIF
        ? o("WAWebWamEnumMediaType").MEDIA_TYPE.PHOTO
        : e === o("WAWebWamEnumMediaType").MEDIA_TYPE.NONE ||
            e === o("WAWebWamEnumMediaType").MEDIA_TYPE.RICH_RESPONSE ||
            e === o("WAWebWamEnumMediaType").MEDIA_TYPE.URL
          ? o("WAWebWamEnumMediaType").MEDIA_TYPE.TEXT
          : e;
    }
    ((l.logAiResponseUserJourneyEvent = u),
      (l.logAiResponseUserJourneyGenaiEvent = c));
  },
  98,
);
