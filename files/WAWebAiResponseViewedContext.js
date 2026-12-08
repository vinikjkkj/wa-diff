__d(
  "WAWebAiResponseViewedContext",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebAiThreadTypeUtils",
    "WAWebBotJourneyLogger",
    "WAWebBotLoggingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebChatCollection",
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
      c = { loadPrompt: g, getRawBotEntryPoint: b };
    async function d(e, t, n) {
      var r;
      if ((n === void 0 && (n = c), !m(e))) return null;
      var a = o("WAWebAiResponseUserJourneyMsgUtils").getBotResponseId(e);
      if (a == null) return null;
      var i = n.getRawBotEntryPoint(e),
        l = await n.loadPrompt(e),
        s = o("WAWebMsgGetters").getSender(e);
      if (l == null || l.id.fromMe !== !0 || s == null) return null;
      var u = h(l.t, t);
      return u == null || !m(e)
        ? null
        : {
            botPromptType: y(l.type),
            botResponseId: a,
            botResponseType: _(e),
            botType: p(e, s),
            chatId: e.id.remote,
            legacyThreadId: (r = C(e.threadIds)) != null ? r : C(l.threadIds),
            msElapsedSincePrompt: u,
            rawBotEntryPoint: i,
            rawPromptEntryPoint: v(l),
          };
    }
    function m(e) {
      if (e.id.fromMe || o("WAWebMsgGetters").getIsCoexV2Relay(e)) return !1;
      var t = o("WAWebMsgGetters").getSender(e),
        n =
          o("WAWebMsgGetters").getIsMetaBotResponse(e) ||
          (t != null && o("WAWebBotUtils").isHatchBot(t));
      return n && f(e) && e.isForwarded !== !0;
    }
    function p(e, t) {
      var n;
      return o("WAWebBotUtils").isTeeBotWid(t)
        ? o("WAWebWamEnumBotType").BOT_TYPE.TEE_BOT
        : o("WAWebWamMsgUtils").getWamBotType({
            chatId: t,
            bizBotType: e.bizBotType,
            botProduct: o("WAWebBotProduct").botProductFromServerValue(
              (n = o("WAWebBotProfileCollection").BotProfileCollection.get(
                t,
              )) == null
                ? void 0
                : n.product,
            ),
          });
    }
    function _(e) {
      return o("WAWebUnifiedResponseUtils").isImagineResponse(e.unifiedResponse)
        ? o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.IMAGE
        : o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE.TEXT;
    }
    function f(e) {
      var t;
      return (
        ((t = e.aiThreadInfo) == null ? void 0 : t.aiThreadType) !==
          o("WAWebAiThreadTypeUtils").AiThreadType.Incognito &&
        e.forwardedAiBotMessageInfo == null &&
        o("WAWebAiResponseUserJourneyMsgUtils").isFinalBotResponse(e)
      );
    }
    async function g(t) {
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
    function h(e, t) {
      if (e == null) return null;
      var n = t - e * s;
      return !Number.isFinite(n) || n < -u ? null : Math.max(0, n);
    }
    function y(e) {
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
    function C(e) {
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
    function b(e) {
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
      if (
        !o("WAWebBotUtils").isMetaAiBot(e.id.remote) &&
        !o("WAWebBotUtils").isHatchBot(e.id.remote)
      )
        return null;
      var l = o(
        "WAWebBotJourneyLogger",
      ).BotJourneyLogger.getBotMetricsEntryPoint();
      return l != null
        ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(l)
        : null;
    }
    function v(e) {
      var t,
        n =
          (t = e.botMetricsMetadata) == null ? void 0 : t.destinationEntryPoint;
      return n != null
        ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(n)
        : null;
    }
    ((l.getAiResponseViewedContext = d), (l.isEligibleAiResponseViewed = m));
  },
  98,
);
