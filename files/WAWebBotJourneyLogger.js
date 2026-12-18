__d(
  "WAWebBotJourneyLogger",
  [
    "WALogger",
    "WAWebBotJourneyWamEvent",
    "WAWebBotLoggingUtils",
    "WAWebBotUtils",
    "WAWebGetSharedSessionId",
    "WAWebHatchLinkedStatusManager",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsBot",
    "WAWebWamEnumBotEntryPointType",
    "WAWebWamEnumChatFilterActionTypes",
    "WAWebWamEnumTsSurface",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c;
    function d(e) {
      var t =
        e != null
          ? o("WAWebBotLoggingUtils").getBotMetricsEntryPointFromBotEntryPoint(
              e,
            )
          : void 0;
      return t != null
        ? o("WAWebBotLoggingUtils").getBotOriginFromBotMetricsEntryPoint(t)
        : void 0;
    }
    var m = (function () {
        function t() {
          ((this.$1 = null), (this.$3 = new Map()), (this.$4 = new Map()));
        }
        var n = t.prototype;
        return (
          (n.setEntryPoint = function (t, n) {
            (this.$3.set(t.toString(), n), (this.$1 = n));
          }),
          (n.getEntryPoint = function () {
            return this.$1;
          }),
          (n.getChatEntryPoint = function (t) {
            var e;
            return (e = this.$3.get(t.toString())) != null ? e : null;
          }),
          (n.getMetaAiChatEntryPoint = function () {
            var e;
            return (e = this.getChatEntryPoint(
              o("WAWebBotUtils").META_BOT_FBID_WID,
            )) != null
              ? e
              : this.getChatEntryPoint(o("WAWebBotUtils").META_BOT_PN_WID);
          }),
          (n.setBotMetricsEntryPoint = function (t, n) {
            o("WAWebUserPrefsBot").storeBotMetricsEntryPoint(t, n);
          }),
          (n.getBotMetricsEntryPoint = function (t) {
            return o("WAWebUserPrefsBot").getStoredBotMetricsEntryPoint(t);
          }),
          (n.clearBotMetricsEntryPoint = function (t) {
            o("WAWebUserPrefsBot").removeStoredBotMetricsEntryPoint(t);
          }),
          (n.getLastBotMetricsEntryPoint = function (t) {
            var e, n;
            return (e = this.getBotMetricsEntryPoint(t)) != null
              ? e
              : (n = this.getThreadBotMetricsMetadata(t)) == null
                ? void 0
                : n.destinationEntryPoint;
          }),
          (n.recordThreadBotMetrics = function (t, n) {
            this.$2 = { chatId: t, metadata: n };
          }),
          (n.clearThreadBotMetrics = function (t) {
            var e;
            ((e = this.$2) == null ? void 0 : e.chatId.equals(t)) === !0 &&
              (this.$2 = null);
          }),
          (n.getOrCreateChatDestinationId = function (t) {
            var e = t.toString(),
              n = this.$4.get(e);
            if (n != null) return n;
            var o = r("WAWebPonyfillsCryptoRandomUUID")();
            return (this.$4.set(e, o), o);
          }),
          (n.endChatDestination = function (t) {
            this.$4.delete(t.toString());
          }),
          (n.getThreadBotMetricsMetadata = function (t) {
            var e = this.$2;
            return e == null || !e.chatId.equals(t) ? null : e.metadata;
          }),
          (n.setDestinationId = function (t) {
            this.$5 = t;
          }),
          (n.getDestinationId = function () {
            return this.$5;
          }),
          (n.setBotPersonaId = function (t) {
            this.$6 = t;
          }),
          (n.log = function (n) {
            var t,
              r,
              a = n.actionType,
              i = n.additionalCategory,
              l = n.aiSessionId,
              s = n.botPersonaId,
              u = n.chatId,
              c = n.conversationStarterIndex,
              m = n.conversationStarterName,
              p = n.entryPoint,
              _ = n.eventTsMs,
              f = n.originEntryPoint,
              g = n.uiSurface,
              h =
                (t =
                  p != null
                    ? p
                    : u != null
                      ? this.getChatEntryPoint(u)
                      : null) != null
                  ? t
                  : void 0,
              y = d(f !== void 0 ? f : h),
              C = new (o("WAWebBotJourneyWamEvent").BotJourneyWamEvent)({
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                actionType: a,
                botEntryPoint: h,
                rawBotEntryPoint: y != null ? y : void 0,
                botPersonaId:
                  (r = s !== void 0 ? s : this.$6) != null ? r : void 0,
                isMetaAiAssistant:
                  u != null ? o("WAWebBotUtils").isMetaAiBot(u) : void 0,
                uiSurface: g,
                aiSessionId: l,
                eventTsMs: _,
                additionalCategory: i,
                conversationStarterName: m,
                conversationStarterIndex: c,
              }),
              b = o("WAWebBotLoggingUtils").getBotEntryPointTypeName(h),
              v = o("WAWebBotLoggingUtils").getChatFilterActionTypeName(a);
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BotJourneyWamEvent:commit entryPoint=",
                  " actionType=",
                  "",
                ])),
              b,
              v,
            ),
              C.commit());
          }),
          (n.logAiChatClick = function (t) {
            this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.AI_CHAT_CLICK,
              chatId: t,
            });
          }),
          (n.logFabClick = function (t) {
            var e = t.fabAction,
              n = t.isMetaAiAssistant;
            try {
              var a,
                i = o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.FAB;
              new (o("WAWebBotJourneyWamEvent").BotJourneyWamEvent)({
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.AI_FAB_CLICK,
                botEntryPoint: i,
                rawBotEntryPoint: (a = d(i)) != null ? a : void 0,
                isMetaAiAssistant: n,
                metaData: f({ fabAction: e, isMetaAiAssistant: n }),
                museChannelStatus: r(
                  "WAWebHatchLinkedStatusManager",
                ).getMuseChannelStatusForLogging(),
                eventTsMs: Date.now(),
              }).commit();
            } catch (e) {
              try {
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[BotJourneyLogger] FAB click log failed",
                      ])),
                  )
                  .sendLogs("bot-journey-fab-click-log-failed");
              } catch (e) {}
            }
          }),
          (n.logFabImpression = function (t) {
            var e = t.isMetaAiAssistant;
            try {
              var n,
                a = o("WAWebWamEnumBotEntryPointType").BOT_ENTRY_POINT_TYPE.FAB;
              new (o("WAWebBotJourneyWamEvent").BotJourneyWamEvent)({
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.AI_FAB_IMPRESSION,
                botEntryPoint: a,
                rawBotEntryPoint: (n = d(a)) != null ? n : void 0,
                isMetaAiAssistant: e,
                museChannelStatus: r(
                  "WAWebHatchLinkedStatusManager",
                ).getMuseChannelStatusForLogging(),
                eventTsMs: Date.now(),
              }).commit();
            } catch (e) {
              try {
                o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "[BotJourneyLogger] FAB impression log failed",
                      ])),
                  )
                  .sendLogs("bot-journey-fab-impression-log-failed");
              } catch (e) {}
            }
          }),
          (n.logImpression = function (t) {
            this.$7(
              o("WAWebWamEnumChatFilterActionTypes").CHAT_FILTER_ACTION_TYPES
                .IMPRESSION,
              "meta_ai_entry",
              "bot-journey-impression-log-failed",
              t,
            );
          }),
          (n.logComposerTap = function (t) {
            this.$7(
              o("WAWebWamEnumChatFilterActionTypes").CHAT_FILTER_ACTION_TYPES
                .COMPOSER_TAP,
              "bot_journey",
              "bot-journey-composer-tap-log-failed",
              t,
            );
          }),
          (n.$7 = function (t, n, a, i) {
            var e = i.botPersonaId,
              l = i.chatId,
              s = i.entryPoint;
            try {
              this.log(
                babelHelpers.extends(
                  {
                    actionType: t,
                    chatId: l,
                    entryPoint: s != null ? s : void 0,
                    eventTsMs: Date.now(),
                  },
                  _(l, e, n),
                ),
              );
            } catch (e) {
              try {
                o("WALogger")
                  .WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[BotJourneyLogger] chat row log failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs(a);
              } catch (e) {}
            }
          }),
          (n.logTosView = function (t) {
            this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.AI_TOS_VIEW,
              entryPoint: t,
            });
          }),
          (n.logTosAccept = function (t) {
            this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.AI_TOS_ACCEPT_CLICK,
              entryPoint: t,
            });
          }),
          (n.logTosDismiss = function (t) {
            this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.AI_TOS_DISMISS_CLICK,
              entryPoint: t,
            });
          }),
          (n.logNullStatePromptSend = function (t, n, r) {
            var e = Date.now();
            (this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.CONVERSATION_STARTER_TAP,
              chatId: t,
              uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT,
              aiSessionId:
                o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                  "bot_journey",
                ),
              conversationStarterName: n != null ? n : void 0,
              conversationStarterIndex: r,
              eventTsMs: e,
            }),
              this.log({
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.AI_NULL_STATE_PROMPT_SEND,
                chatId: t,
                entryPoint: o("WAWebWamEnumBotEntryPointType")
                  .BOT_ENTRY_POINT_TYPE.AI_NULL_STATE,
                originEntryPoint: this.getChatEntryPoint(t),
                uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT,
                aiSessionId:
                  o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                    "bot_journey",
                  ),
                eventTsMs: e,
              }));
          }),
          (n.logModeSelectionImpression = function (t, n) {
            n === void 0 &&
              (n = o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT_COMPOSER);
            var e = this.getChatEntryPoint(t);
            e != null &&
              this.log({
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.MODE_SELECTION_IMPRESSION,
                entryPoint: e,
                uiSurface: n,
                aiSessionId:
                  o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                    "bot_journey",
                  ),
                eventTsMs: Date.now(),
              });
          }),
          (n.logModeSelectionClick = function (t, n) {
            (n === void 0 &&
              (n = o("WAWebWamEnumTsSurface").TS_SURFACE
                .META_AI_MODE_SELECTION_BOTTOM_SHEET),
              this.getChatEntryPoint(t) != null &&
                this.log({
                  actionType: o("WAWebWamEnumChatFilterActionTypes")
                    .CHAT_FILTER_ACTION_TYPES.MODE_SELECTION_CLICK,
                  chatId: t,
                  uiSurface: n,
                  aiSessionId:
                    o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                      "bot_journey",
                    ),
                  eventTsMs: Date.now(),
                }));
          }),
          t
        );
      })(),
      p = new m();
    function _(e, t, n) {
      return o("WAWebBotUtils").isMetaAiBot(e)
        ? {
            aiSessionId: o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(n),
            botPersonaId: null,
            uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT,
          }
        : {
            botPersonaId: o("WAWebBotUtils").isHatchBot(e)
              ? o("WAWebBotUtils").HATCH_BOT_FBID_WID.user
              : t != null
                ? t
                : null,
            uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_CHAT,
          };
    }
    function f(e) {
      var t = e.fabAction,
        n = e.isMetaAiAssistant;
      if (!(n || t == null)) return JSON.stringify({ fab_action: "muse:" + t });
    }
    l.BotJourneyLogger = p;
  },
  98,
);
