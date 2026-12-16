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
    "WAWebWamEnumAiResponseViewedMomentType",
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
    async function d(e, t, n, r) {
      var a;
      if (
        (n === void 0 && (n = c),
        r === void 0 &&
          (r = o("WAWebWamEnumAiResponseViewedMomentType")
            .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED),
        !p(e, r) || !m(e))
      )
        return null;
      var i = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e),
        l = n.getRawBotEntryPoint(e),
        s = await n.loadPrompt(e),
        u = o("WAWebMsgGetters").getSender(e);
      if (s == null || s.id.fromMe !== !0 || u == null) return null;
      var d = y(s.t, t);
      return d == null || !p(e, r)
        ? null
        : {
            botPromptType: C(s.type),
            botResponseId: i,
            botResponseType: f(e),
            botType: _(e, u),
            chatId: e.id.remote,
            legacyThreadId: (a = b(e.threadIds)) != null ? a : b(s.threadIds),
            msElapsedSincePrompt: d,
            rawBotEntryPoint: l,
            rawPromptEntryPoint: S(s),
          };
    }
    function m(e) {
      return (
        o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e) != null ||
        o("WAWebMsgGetters").getIsHatchBotResponse(e)
      );
    }
    function p(e, t) {
      if (
        (t === void 0 &&
          (t = o("WAWebWamEnumAiResponseViewedMomentType")
            .AI_RESPONSE_VIEWED_MOMENT_TYPE.RESPONSE_VIEWED),
        e.id.fromMe || o("WAWebMsgGetters").getIsCoexV2Relay(e))
      )
        return !1;
      var n =
        o("WAWebMsgGetters").getIsMetaBotResponse(e) ||
        o("WAWebMsgGetters").getIsHatchBotResponse(e);
      return n && g(e, t);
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
    function g(e, t) {
      var n;
      return (
        ((n = e.aiThreadInfo) == null ? void 0 : n.aiThreadType) !==
          o("WAWebAiThreadTypeUtils").AiThreadType.Incognito &&
        e.forwardedAiBotMessageInfo == null &&
        e.isForwarded !== !0 &&
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        (t ===
          o("WAWebWamEnumAiResponseViewedMomentType")
            .AI_RESPONSE_VIEWED_MOMENT_TYPE.FIRST_RESPONSE_TOKEN_VIEWED ||
          o("WAWebAiResponseUserJourneyMsgUtils").isFinalBotResponse(e))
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
