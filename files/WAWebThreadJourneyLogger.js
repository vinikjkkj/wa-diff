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
    "WAWebWamEnumMetaAiActionEntryPoint",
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
              r = n.entryPoint,
              a = n.hashedThreadId,
              i = n.threadActionType,
              l = n.threadCreationTs,
              s = n.threadId,
              u =
                o("WAWebUserPrefsBot").getOrCreateMetaAiSessionId(
                  "thread_journey",
                ),
              c = (t = r != null ? r : this.$1) != null ? t : void 0;
            r != null && (this.$1 = r);
            var d = o("WAWebBotJourneyLogger").BotJourneyLogger.getEntryPoint(),
              m =
                d != null
                  ? o(
                      "WAWebBotLoggingUtils",
                    ).getBotMetricsEntryPointFromBotEntryPoint(d)
                  : void 0,
              p =
                m != null
                  ? o(
                      "WAWebBotLoggingUtils",
                    ).getBotOriginFromBotMetricsEntryPoint(m)
                  : void 0,
              _ =
                a != null
                  ? a
                  : s != null
                    ? await o("WAWebChatThreadLogging").getThreadIDHMAC(s)
                    : void 0,
              f = new (o(
                "WAWebAiThreadsUserJourneyWamEvent",
              ).AiThreadsUserJourneyWamEvent)({
                aiSessionId: u,
                appSessionId: o("WAWebGetSharedSessionId").getSharedSessionId(),
                conversationThreadCreationTs: l != null ? l : void 0,
                conversationThreadId: _ != null ? _ : void 0,
                eventTsMs: Date.now(),
                metaAiActionEntryPoint: c,
                rawBotEntryPoint: p != null ? p : void 0,
                threadActionType: i,
              }),
              g = o("WAWebBotLoggingUtils").getMetaAiActionEntryPointName(c),
              h = o("WAWebBotLoggingUtils").getThreadActionTypeName(i);
            (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "ThreadJourneyWamEvent:commit entryPoint=",
                  " actionType=",
                  "",
                ])),
              g,
              h,
            ),
              f.commit());
          }),
          (n.logNewChatClick = function (t) {
            this.log({
              entryPoint: t,
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.CLICK_NEW_CHAT,
            });
          }),
          (n.logThreeDotMenuClick = function () {
            this.log({
              entryPoint: o("WAWebWamEnumMetaAiActionEntryPoint")
                .META_AI_ACTION_ENTRY_POINT.THREE_DOT_MENU,
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.THREE_DOT_MENU,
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
          (n.logThreadRename = function (t, n) {
            this.log({
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.RENAME,
              threadCreationTs: n == null ? void 0 : n.toString(),
              threadId: t,
            });
          }),
          (n.logThreadPin = function (t, n) {
            this.log({
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.PIN,
              threadCreationTs: n == null ? void 0 : n.toString(),
              threadId: t,
            });
          }),
          (n.logThreadUnpin = function (t, n) {
            this.log({
              threadActionType: o("WAWebWamEnumThreadActionTypes")
                .THREAD_ACTION_TYPES.UNPIN,
              threadCreationTs: n == null ? void 0 : n.toString(),
              threadId: t,
            });
          }),
          (n.logThreadDelete = function (t, n) {
            var e = this;
            (async function () {
              var r = await Promise.all(
                t.map(function (e) {
                  return o("WAWebChatThreadLogging").getThreadIDHMAC(e);
                }),
              );
              await Promise.all(
                r.map(function (t, r) {
                  var a;
                  return e.log({
                    hashedThreadId: t,
                    threadActionType: o("WAWebWamEnumThreadActionTypes")
                      .THREAD_ACTION_TYPES.DELETE,
                    threadCreationTs:
                      n == null || (a = n[r]) == null ? void 0 : a.toString(),
                  });
                }),
              );
            })();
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
    l.ThreadJourneyLogger = u;
  },
  98,
);
