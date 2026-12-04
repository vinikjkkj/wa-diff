__d(
  "WAWebMetaAiChatActionEvents",
  [
    "WALogger",
    "WAWebChatActionWamEvent",
    "WAWebMetaAiConversationThreadId",
    "WAWebWamEnumChatActionChatType",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, r) {
      var a = t.chatType,
        i = t.chatWid;
      try {
        var l = await o(
            "WAWebMetaAiConversationThreadId",
          ).getMetaAiConversationThreadId(i, a),
          s = a === "META_AI_THREAD" ? r.threadInboxPosition : null,
          u = new (o("WAWebChatActionWamEvent").ChatActionWamEvent)({
            chatActionChatType: o("WAWebWamEnumChatActionChatType")
              .CHAT_ACTION_CHAT_TYPE[a],
            chatActionEntryPoint: r.entryPoint,
            chatActionType: n,
          });
        (l != null && (u.conversationThreadId = l),
          s != null && (u.threadInboxPosition = s),
          u.commit());
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[meta-ai-chat-action] log-failed",
              ])),
          )
          .sendLogs("meta-ai-chat-action-log-failed");
      }
    }
    async function c(e, t) {
      try {
        var n = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMetaAiConversationThreadId(e, t);
        return n != null
          ? {
              chatActionChatType: o("WAWebWamEnumChatActionChatType")
                .CHAT_ACTION_CHAT_TYPE[t],
              conversationThreadId: n,
            }
          : {
              chatActionChatType: o("WAWebWamEnumChatActionChatType")
                .CHAT_ACTION_CHAT_TYPE[t],
            };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[meta-ai-chat-action] capture-failed",
                ])),
            )
            .sendLogs("meta-ai-chat-action-capture-failed"),
          {}
        );
      }
    }
    ((l.commitMetaAiChatListAction = u), (l.readMetaAiChatActionFields = c));
  },
  98,
);
