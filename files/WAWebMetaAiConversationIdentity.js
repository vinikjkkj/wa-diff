__d(
  "WAWebMetaAiConversationIdentity",
  ["WAWebBotGating"],
  function (t, n, r, o, a, i, l) {
    var e = { conversationThreadId: null, isCanonicalThread: null };
    function s(t) {
      return t == null ||
        (t.chatType === "META_AI" &&
          !o("WAWebBotGating").isMetaAiThreadRenderingEnabled())
        ? e
        : {
            conversationThreadId: t.conversationThreadId,
            isCanonicalThread: t.chatType === "META_AI",
          };
    }
    l.getMetaAiConversationIdentity = s;
  },
  98,
);
