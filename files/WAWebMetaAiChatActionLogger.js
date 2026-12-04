__d(
  "WAWebMetaAiChatActionLogger",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotUtils",
    "WAWebMetaAiThreadChat",
    "WAWebWamEnumChatActionEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")("WAWebMetaAiChatActionEvents").__setRef(
        "WAWebMetaAiChatActionLogger",
      ),
      u = r("JSResourceForInteraction")(
        "WAWebMetaAiConversationThreadId",
      ).__setRef("WAWebMetaAiChatActionLogger");
    function c(e) {
      return e.isUser()
        ? o("WAWebBotUtils").isMetaAiBot(e)
          ? "META_AI"
          : o("WAWebMetaAiThreadChat").isMetaAiThreadChat(e)
            ? "META_AI_THREAD"
            : null
        : null;
    }
    function d(e, t, n) {
      if (n != null) {
        var r = c(e);
        r != null &&
          _().then(function (o) {
            return o == null
              ? void 0
              : o.commitMetaAiChatListAction(
                  { chatWid: e, chatType: r },
                  t,
                  p(n),
                );
          });
      }
    }
    async function m(e, t, n) {
      try {
        var r = await u.load();
        return await r.getMetaAiConversationThreadId(e, t);
      } catch (e) {
        return (n(), null);
      }
    }
    function p(e) {
      var t = e.chatActionEntryPoint,
        n = e.chatListIndex;
      return {
        entryPoint: t,
        threadInboxPosition:
          t ===
          o("WAWebWamEnumChatActionEntryPoint").CHAT_ACTION_ENTRY_POINT
            .SEARCH_LIST
            ? null
            : n,
      };
    }
    function _() {
      return s.load().catch(function () {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[meta-ai-chat-action] load-failed",
                ])),
            )
            .sendLogs("meta-ai-chat-action-load-failed"),
          null
        );
      });
    }
    function f(e) {
      var t = c(e),
        n =
          t == null
            ? Promise.resolve({})
            : _().then(function (n) {
                var r;
                return (r =
                  n == null ? void 0 : n.readMetaAiChatActionFields(e, t)) !=
                  null
                  ? r
                  : {};
              });
      return {
        resolve: function () {
          return n;
        },
      };
    }
    ((l.resolveMetaAiChatActionChatType = c),
      (l.logMetaAiChatListAction = d),
      (l.loadMetaAiConversationThreadId = m),
      (l.captureMetaAiChatActionFields = f));
  },
  98,
);
