__d(
  "WAWebMetaAiChatActionIdentity",
  ["WAWebMetaAiChatActionLogger", "WAWebMetaAiConversationThreadId"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o("WAWebMetaAiChatActionLogger").resolveMetaAiChatActionChatType(
        e,
      );
      return t == null
        ? null
        : {
            chatType: t,
            conversationThreadId: await o(
              "WAWebMetaAiConversationThreadId",
            ).getMetaAiConversationThreadId(e, t),
          };
    }
    l.resolveMetaAiChatActionIdentity = e;
  },
  98,
);
