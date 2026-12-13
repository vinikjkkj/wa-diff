__d(
  "WAWebGetAiBotContextForForwardedMsg",
  [
    "WAWebBotBaseGating",
    "WAWebBotProfileCollection",
    "WAWebBotSignatureVerificationGating",
    "WAWebBotUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      t === void 0 && (t = e.type);
      var n = s(e);
      return n != null &&
        o(
          "WAWebBotSignatureVerificationGating",
        ).requiresSignedReplyForAttribution(n.botId) &&
        t !== o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE
        ? void 0
        : n;
    }
    function s(e) {
      var t,
        n = e.forwardedAiBotMessageInfo;
      if (n != null)
        return o("WAWebBotBaseGating").isAiForwardAttributionEnabled()
          ? n
          : void 0;
      var r = o("WAWebMsgGetters").getSender(e);
      if (
        !(
          r == null ||
          !r.isBot() ||
          !o("WAWebBotBaseGating").isAiForwardAttributionEnabled()
        ) &&
        !o("WAWebBotUtils").isBotChannelFBID(r)
      ) {
        var a = o("WAWebWidFactory").asBotWidOrThrow(r),
          i = o("WAWebBotProfileCollection").BotProfileCollection.get(r);
        return {
          botId: a,
          botName: i == null ? void 0 : i.name,
          creatorName:
            (t = i == null ? void 0 : i.creatorName) != null ? t : void 0,
          validationStatus: "pending",
        };
      }
    }
    l.getAiBotContextForForwardedMsg = e;
  },
  98,
);
