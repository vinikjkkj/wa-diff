__d(
  "WAWebBotJourneyLogger",
  [
    "WALogger",
    "WAWebBotJourneyWamEvent",
    "WAWebBotLoggingUtils",
    "WAWebGetSharedSessionId",
    "WAWebHatchLinkedStatusManager",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebUserPrefsBot",
    "WAWebWamEnumBotEntryPointType",
    "WAWebWamEnumChatFilterActionTypes",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    function c(e) {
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
    var d = (function () {
        function t() {
          ((this.$1 = null), (this.$3 = new Map()));
        }
        var n = t.prototype;
        return (
          (n.setEntryPoint = function (t) {
            this.$1 = t;
          }),
          (n.getEntryPoint = function () {
            return this.$1;
          }),
          (n.setBotMetricsEntryPoint = function (t, n) {
            o("WAWebUserPrefsBot").storeBotMetricsEntryPoint(t, n);
          }),
          (n.getBotMetricsEntryPoint = function (t) {
            return o("WAWebUserPrefsBot").getStoredBotMetricsEntryPoint(t);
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
              n = this.$3.get(e);
            if (n != null) return n;
            var o = r("WAWebPonyfillsCryptoRandomUUID")();
            return (this.$3.set(e, o), o);
          }),
          (n.endChatDestination = function (t) {
            this.$3.delete(t.toString());
          }),
          (n.getThreadBotMetricsMetadata = function (t) {
            var e = this.$2;
            return e == null || !e.chatId.equals(t) ? null : e.metadata;
          }),
          (n.setDestinationId = function (t) {
            this.$4 = t;
          }),
          (n.getDestinationId = function () {
            return this.$4;
          }),
          (n.setBotPersonaId = function (t) {
            this.$5 = t;
          }),
          (n.log = function (n) {
            var t,
              r,
              a = n.actionType,
              i = n.additionalCategory,
              l = n.aiSessionId,
              s = n.conversationStarterIndex,
              u = n.conversationStarterName,
              d = n.entryPoint,
              m = n.eventTsMs,
              p = n.originEntryPoint,
              _ = n.uiSurface,
              f = (t = d != null ? d : this.$1) != null ? t : void 0,
              g = c(p !== void 0 ? p : f),
              h = new (o("WAWebBotJourneyWamEvent").BotJourneyWamEvent)({
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                actionType: a,
                botEntryPoint: f,
                rawBotEntryPoint: g != null ? g : void 0,
                botPersonaId: (r = this.$5) != null ? r : void 0,
                uiSurface: _,
                aiSessionId: l,
                eventTsMs: m,
                additionalCategory: i,
                conversationStarterName: u,
                conversationStarterIndex: s,
              }),
              y = o("WAWebBotLoggingUtils").getBotEntryPointTypeName(f),
              C = o("WAWebBotLoggingUtils").getChatFilterActionTypeName(a);
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BotJourneyWamEvent:commit entryPoint=",
                  " actionType=",
                  "",
                ])),
              y,
              C,
            ),
              h.commit());
          }),
          (n.logAiChatClick = function () {
            this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.AI_CHAT_CLICK,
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
                rawBotEntryPoint: (a = c(i)) != null ? a : void 0,
                isMetaAiAssistant: n,
                metaData: p({ fabAction: e, isMetaAiAssistant: n }),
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
                rawBotEntryPoint: (n = c(a)) != null ? n : void 0,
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
          (n.logNullStatePromptSend = function (t, n) {
            var e = Date.now();
            (this.log({
              actionType: o("WAWebWamEnumChatFilterActionTypes")
                .CHAT_FILTER_ACTION_TYPES.CONVERSATION_STARTER_TAP,
              uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT,
              aiSessionId:
                o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                  "bot_journey",
                ),
              conversationStarterName: t != null ? t : void 0,
              conversationStarterIndex: n,
              eventTsMs: e,
            }),
              this.log({
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.AI_NULL_STATE_PROMPT_SEND,
                entryPoint: o("WAWebWamEnumBotEntryPointType")
                  .BOT_ENTRY_POINT_TYPE.AI_NULL_STATE,
                originEntryPoint: this.$1,
                uiSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT,
                aiSessionId:
                  o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                    "bot_journey",
                  ),
                eventTsMs: e,
              }));
          }),
          (n.logModeSelectionImpression = function (t) {
            t === void 0 &&
              (t = o("WAWebWamEnumTsSurface").TS_SURFACE.META_AI_CHAT_COMPOSER);
            var e = this.$1;
            e != null &&
              this.log({
                actionType: o("WAWebWamEnumChatFilterActionTypes")
                  .CHAT_FILTER_ACTION_TYPES.MODE_SELECTION_IMPRESSION,
                entryPoint: e,
                uiSurface: t,
                aiSessionId:
                  o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                    "bot_journey",
                  ),
                eventTsMs: Date.now(),
              });
          }),
          (n.logModeSelectionClick = function (t) {
            (t === void 0 &&
              (t = o("WAWebWamEnumTsSurface").TS_SURFACE
                .META_AI_MODE_SELECTION_BOTTOM_SHEET),
              this.$1 != null &&
                this.log({
                  actionType: o("WAWebWamEnumChatFilterActionTypes")
                    .CHAT_FILTER_ACTION_TYPES.MODE_SELECTION_CLICK,
                  uiSurface: t,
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
      m = new d();
    function p(e) {
      var t = e.fabAction,
        n = e.isMetaAiAssistant;
      if (!(n || t == null)) return JSON.stringify({ fab_action: "muse:" + t });
    }
    l.BotJourneyLogger = m;
  },
  98,
);
