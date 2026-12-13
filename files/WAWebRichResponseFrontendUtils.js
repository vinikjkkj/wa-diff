__d(
  "WAWebRichResponseFrontendUtils",
  [
    "WAWebBotTypes",
    "WAWebForwardedBotMessageUtils",
    "WAWebFrontendMsgGetters",
    "WAWebGetPlainTextFromBotMsg",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.botEditType === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        e.botEditType === o("WAWebBotTypes").BotMsgEditType.INNER
        ? !1
        : u(e);
    }
    function s(t) {
      return o("WAWebForwardedBotMessageUtils").isMaskedForwardedBotCopy(t)
        ? !1
        : o("WAWebFrontendMsgGetters").getAsRichResponse(t) == null || e(t);
    }
    function u(e) {
      var t = o("WAWebGetPlainTextFromBotMsg").getPlainTextFromBotMsg(e);
      return t != null && t.trim().length > 0;
    }
    ((l.canReplyRichResponse = e),
      (l.canQuoteBotContent = s),
      (l.botMsgHasExtractableText = u));
  },
  98,
);
