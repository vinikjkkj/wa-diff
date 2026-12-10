__d(
  "WAWebChatMuteLogger",
  [
    "WALogger",
    "WAWebBizAiAgentGating",
    "WAWebChatGetters",
    "WAWebChatMuteWamEvent",
    "WAWebMetaAiChatActionLogger",
    "WAWebWamEnumActionConducted",
    "WAWebWamEnumMuteChatType",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e, t, n) {
      d(e, {
        actionConducted: o("WAWebWamEnumActionConducted").ACTION_CONDUCTED.MUTE,
        muteDuration: n,
        muteEntryPoint: t,
      });
    }
    function c(e, t) {
      d(e, {
        actionConducted: o("WAWebWamEnumActionConducted").ACTION_CONDUCTED
          .UNMUTE,
        muteEntryPoint: t,
      });
    }
    function d(t, n) {
      var r,
        a,
        i = t.id.isAiHub()
          ? null
          : o("WAWebMetaAiChatActionLogger").resolveMetaAiChatActionChatType(
              t.id,
            );
      if (i != null) {
        m(t, n, i).catch(function () {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat-mute] meta-ai-commit-failed",
                ])),
            )
            .sendLogs("chat-mute-meta-ai-commit-failed");
        });
        return;
      }
      var l = o("WAWebChatGetters").getIsGroup(t);
      new (o("WAWebChatMuteWamEvent").ChatMuteWamEvent)(
        babelHelpers.extends(
          {},
          n,
          { muteChatType: p(t) },
          l
            ? {
                muteGroupSize:
                  (r =
                    (a = t.groupMetadata) == null ||
                    (a = a.participants) == null
                      ? void 0
                      : a.length) != null
                    ? r
                    : 0,
              }
            : {},
        ),
      ).commit();
    }
    async function m(e, t, n) {
      var r = await o(
          "WAWebMetaAiChatActionLogger",
        ).loadMetaAiConversationThreadId(e.id, n, function () {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[chat-mute] thread-id-read-failed",
                ])),
            )
            .sendLogs("chat-mute-thread-id-read-failed");
        }),
        a = new (o("WAWebChatMuteWamEvent").ChatMuteWamEvent)(
          babelHelpers.extends({}, t, {
            muteChatType: o("WAWebWamEnumMuteChatType").MUTE_CHAT_TYPE[n],
          }),
        );
      (r != null && (a.conversationThreadId = r), a.commit());
    }
    function p(e) {
      return e.id.isAiHub() &&
        o("WAWebBizAiAgentGating").isBizAiHubChatTypeLoggingEnabled()
        ? o("WAWebWamEnumMuteChatType").MUTE_CHAT_TYPE.BIZ_AI
        : o("WAWebChatGetters").getIsGroup(e)
          ? o("WAWebWamEnumMuteChatType").MUTE_CHAT_TYPE.GROUP
          : o("WAWebWamEnumMuteChatType").MUTE_CHAT_TYPE.ONE_ON_ONE;
    }
    ((l.logChatMute = u), (l.logChatUnmute = c));
  },
  98,
);
