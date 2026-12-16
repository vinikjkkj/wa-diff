__d(
  "WAWebAiResponseViewedContext",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebAiThreadTypeUtils",
    "WAWebBotJourneyLogger",
    "WAWebBotLoggingUtils",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebFrontendWamBotProfile",
    "WAWebLidMigrationUtils",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebThreadUtils",
    "WAWebUnifiedResponseUtils",
    "WAWebWamEnumBotPromptType",
    "WAWebWamEnumBotResponseType",
    "WAWebWamEnumBotType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1e3,
      u = 60 * s,
      c = { loadPrompt: h, getRawBotEntryPoint: v };
    async function d(e, t, n) {
      var r;
      if ((n === void 0 && (n = c), !p(e) || !m(e))) return null;
      var a = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e),
        i = n.getRawBotEntryPoint(e),
        l = await n.loadPrompt(e),
        s = o("WAWebMsgGetters").getSender(e);
      if (l == null || l.id.fromMe !== !0 || s == null) return null;
      var u = y(l.t, t);
      return u == null || !p(e)
        ? null
        : {
            botPromptType: C(l.type),
            botResponseId: a,
            botResponseType: f(e),
            botType: _(e, s),
            chatId: e.id.remote,
            legacyThreadId: (r = b(e.threadIds)) != null ? r : b(l.threadIds),
            msElapsedSincePrompt: u,
            rawBotEntryPoint: i,
            rawPromptEntryPoint: S(l),
          };
    }
    function m(e) {
      return (
        o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e) != null ||
        o("WAWebMsgGetters").getIsHatchBotResponse(e)
      );
    }
    function p(e) {
      if (e.id.fromMe || o("WAWebMsgGetters").getIsCoexV2Relay(e)) return !1;
      var t =
        o("WAWebMsgGetters").getIsMetaBotResponse(e) ||
        o("WAWebMsgGetters").getIsHatchBotResponse(e);
      return t && g(e) && e.isForwarded !== !0;
    }
    function _(e, t) {
      return o("WAWebBotUtils").isTeeBotWid(t)
        ? o("WAWebWamEnumBotType").BOT_TYPE.TEE_BOT
        : o("WAWebWamMsgUtils").getWamBotType({
            chatId: t,
            bizBotType: e.bizBotType,
            botProfile: o(
              "WAWebFrontendWamBotProfile",
            ).getFrontendWamBotProfile(t),
          });
    }
    function f(e) {
      return o("WAWebUnifiedResponseUtils").isImagineResponse(e.unifiedResponse)
        ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE
        : o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.TEXT;
    }
    function g(e) {
      var t;
      return (
        ((t = e.aiThreadInfo) == null ? void 0 : t.aiThreadType) !==
          o("WAWebAiThreadTypeUtils").AiThreadType.Incognito &&
        e.forwardedAiBotMessageInfo == null &&
        o("WAWebAiResponseUserJourneyMsgUtils").isFinalBotResponse(e)
      );
    }
    async function h(t) {
      var n = o("WAWebBotUtils").getBotPromptMsgKey(t);
      if (n == null) return null;
      try {
        var a,
          i = o("WAWebLidMigrationUtils").getAlternateMsgKey(n),
          l = i != null ? [n, i] : [n],
          s = l
            .map(function (e) {
              return o("WAWebMsgCollection").MsgCollection.get(e);
            })
            .find(function (e) {
              return e != null;
            });
        if (s != null) return s;
        var u = l.map(function (e) {
            return e.toString();
          }),
          c = await o("WAWebMsgCollection").MsgCollection.getMessagesById(u),
          d = c.messages;
        return (a = u
          .map(function (e) {
            return d.find(function (t) {
              return t.id.toString() === e;
            });
          })
          .find(function (e) {
            return e != null;
          })) != null
          ? a
          : null;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response viewed] failed to load persisted prompt",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("ai-response-viewed-prompt-hydration-failed"),
          null
        );
      }
    }
    function y(e, t) {
      if (e == null) return null;
      var n = t - e * s;
      return !Number.isFinite(n) || n < -u ? null : Math.max(0, n);
    }
    function C(e) {
      return e === o("WAWebMsgType").MSG_TYPE.IMAGE
        ? o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE.IMAGE
        : e === o("WAWebMsgType").MSG_TYPE.AUDIO ||
            e === o("WAWebMsgType").MSG_TYPE.PTT
          ? o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE.PTT
          : e === o("WAWebMsgType").MSG_TYPE.DOCUMENT
            ? o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE.DOCUMENT
            : e === o("WAWebMsgType").MSG_TYPE.ALBUM
              ? o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE.COLLECTION
              : o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE.TEXT;
    }
    function b(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.find(function (e) {
              return e.type === o("WAWebThreadUtils").ThreadType.AiThread;
            })) != null
        ? t
        : null;
    }
    function v(e) {
      var t,
        n,
        r =
          (t = e.botMetricsMetadata) == null ? void 0 : t.destinationEntryPoint;
      if (r != null)
        return o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(
          r,
        );
      var a =
          (n = o("WAWebChatCollection").ChatCollection.get(e.id.remote)) == null
            ? void 0
            : n.chatEntryPoint,
        i =
          a != null
            ? o(
                "WAWebBotLoggingUtils",
              ).getBotMetricsEntryPointFromChatEntryPoint(a)
            : null;
      if (i != null)
        return o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(
          i,
        );
      var l = o(
        "WAWebBotJourneyLogger",
      ).BotJourneyLogger.getBotMetricsEntryPoint(e.id.remote);
      return l != null
        ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(l)
        : null;
    }
    function S(e) {
      var t,
        n =
          (t = e.botMetricsMetadata) == null ? void 0 : t.destinationEntryPoint;
      return n != null
        ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(n)
        : null;
    }
    ((l.getAiResponseViewedContext = d),
      (l.isAiResponseViewIdentifiable = m),
      (l.isEligibleAiResponseViewed = p));
  },
  98,
);
