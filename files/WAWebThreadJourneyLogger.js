__d(
  "WAWebThreadJourneyLogger",
  [
    "WALogger",
    "WAWebAiThreadsUserJourneyWamEvent",
    "WAWebBotJourneyLogger",
    "WAWebBotLoggingUtils",
    "WAWebChatThreadLogging",
    "WAWebGetSharedSessionId",
    "WAWebUserPrefsBot",
    "WAWebWamEnumThreadActionTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function () {
        function t() {
          var e = this;
          this.logFirstPromptSent = function (t, n) {
            ((e.$2 = t),
              e.log({
                threadActionType: o("WAWebWamEnumThreadActionTypes")
                  .THREAD_ACTION_TYPES.FIRST_PROMPT_SENT,
                threadCreationTs: n == null ? void 0 : n.toString(),
                threadId: t,
              }));
          };
        }
        var n = t.prototype;
        return (
          (n.maybeGenAiSessionId = function () {
            o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId("meta_ai_entry");
          }),
          (n.getAiSessionId = function (t) {
            return t != null
              ? o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(t)
              : o("WAWebUserPrefsBot").getMetaAiSessionId();
          }),
          (n.getLastMessageSentAiThreadId = function () {
            return this.$2;
          }),
          (n.clearAiThreadLoggingContext = function () {
            (o("WAWebUserPrefsBot").clearMetaAiSessionId(), (this.$2 = null));
          }),
          (n.log = async function (n) {
            var t,
              r = n.chatId,
              a = n.entryPoint,
              i = n.hashedThreadId,
              l = n.threadActionType,
              s = n.threadCreationTs,
              u = n.threadId,
              d =
                o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                  "thread_journey",
                ),
              m = (t = a != null ? a : this.$1) != null ? t : void 0;
            a != null && (this.$1 = a);
            var p = c(r != null ? r : u == null ? void 0 : u.key.remote),
              _ =
                p != null
                  ? o(
                      "WAWebBotLoggingUtils",
                    ).getBotOriginFromBotMetricsEntryPoint(p)
                  : void 0,
              f =
                i != null
                  ? i
                  : u != null
                    ? await o("WAWebChatThreadLogging").getThreadIDHMAC(u)
                    : void 0,
              g = new (o(
                "WAWebAiThreadsUserJourneyWamEvent",
              ).AiThreadsUserJourneyWamEvent)({
                aiSessionId: d,
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                conversationThreadCreationTs: s != null ? s : void 0,
                conversationThreadId: f != null ? f : void 0,
                eventTsMs: Date.now(),
                metaAiActionEntryPoint: m,
                rawBotEntryPoint: _ != null ? _ : void 0,
                threadActionType: l,
              }),
              h = o("WAWebBotLoggingUtils").getMetaAiActionEntryPointName(m),
              y = o("WAWebBotLoggingUtils").getThreadActionTypeName(l);
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "ThreadJourneyWamEvent:commit entryPoint=",
                  " actionType=",
                  "",
                ])),
              h,
              y,
            ),
              g.commit());
          }),
          (n.logNewChatClick = function (t) {
            this.log({
              entryPoint: t,
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.CLICK_NEW_CHAT,
            });
          }),
          (n.logThreadEnter = function (t, n, r) {
            this.log({
              entryPoint: n,
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.THREAD_ENTER,
              threadCreationTs: r == null ? void 0 : r.toString(),
              threadId: t,
            });
          }),
          (n.logSearchResultShown = function () {
            this.log({
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.SEARCH_RESULT_SHOWN,
            });
          }),
          (n.logSearchResultClick = function (t, n) {
            this.log({
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.SEARCH_RESULT_CLICK,
              threadCreationTs: n == null ? void 0 : n.toString(),
              threadId: t,
            });
          }),
          t
        );
      })(),
      u = new s();
    function c(e) {
      if (e != null)
        return o(
          "WAWebBotJourneyLogger",
        ).BotJourneyLogger.getLastBotMetricsEntryPoint(e);
      var t = o(
        "WAWebBotJourneyLogger",
      ).BotJourneyLogger.getMetaAiChatEntryPoint();
      return t != null
        ? o("WAWebBotLoggingUtils").getBotMetricsEntryPointFromBotEntryPoint(t)
        : null;
    }
    l.ThreadJourneyLogger = u;
  },
  98,
);
