__d(
  "WAWebAskMetaAiQuotedMediaSend",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotForwardCapability",
    "WAWebBotGating",
    "WAWebBotReplaceMentionWidsWithPushnames",
    "WAWebBotUtils",
    "WAWebLazyLoadedRetriable",
    "WAWebMediaLocalAvailability",
    "WAWebMediaTypes",
    "WAWebMetaAiForwardedText",
    "WAWebMsgType",
    "WAWebPathfinderAccountToken",
    "WAWebSendMsgResultAction",
    "WAWebSendTextMsgChatAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebMediaForwardMediaMsg")
          .__setRef("WAWebAskMetaAiQuotedMediaSend")
          .load();
      }, "AskMetaAiForwardMediaMsg");
    function d(e, t) {
      if (t == null || !o("WAWebBotUtils").isMetaAiBot(e.id)) return !1;
      var n = t.id.remote;
      return n == null ||
        n.equals(e.id) ||
        !o("WAWebBotForwardCapability").canForwardMsgToMetaAi([t]) ||
        (t.mediaObject != null && !m(t))
        ? !1
        : o("WAWebBotGating").isAskMetaAiImprovementEnabled();
    }
    function m(e) {
      var t;
      return (
        o("WAWebMediaLocalAvailability").isMsgMediaAvailableLocally(e) ||
        ((t = e.mediaObject) == null ? void 0 : t.downloadStage) ===
          o("WAWebMediaTypes").DownloadStage.RESOLVED
      );
    }
    function p(e, t) {
      if (
        t.type !== o("WAWebMsgType").MSG_TYPE.IMAGE &&
        t.type !== o("WAWebMsgType").MSG_TYPE.VIDEO
      )
        return !1;
      var n = t.id.remote;
      return (
        o("WAWebBotUtils").isMetaAiBot(e.id) &&
        n != null &&
        !n.equals(e.id) &&
        o("WAWebBotForwardCapability").canForwardMsgToMetaAi([t])
      );
    }
    async function _(e, t, n) {
      var r = n.quotedMsg;
      if (r == null || !d(e, r)) return f(e, t, n);
      var a = o(
        "WAWebPathfinderAccountToken",
      ).resolvePathfinderCaptureAccountToken(n.pathfinderAccountToken);
      return g({
        chat: e,
        options: babelHelpers.extends({}, n, { pathfinderAccountToken: a }),
        quotedMsg: r,
        text: t,
      });
    }
    async function f(e, t, n) {
      var r = await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(e, t, n);
      return (
        (r == null ? void 0 : r.messageSendResult) ===
        o("WAWebSendMsgResultAction").SendMsgResult.OK
      );
    }
    async function g(t) {
      var n = t.chat,
        a = t.options,
        i = t.quotedMsg,
        l = t.text;
      if (i.type === o("WAWebMsgType").MSG_TYPE.CHAT) {
        var s,
          u = (s = i.body) != null ? s : "";
        try {
          u = o(
            "WAWebBotReplaceMentionWidsWithPushnames",
          ).replaceMentionsInText(
            u,
            await o("WAWebBotReplaceMentionWidsWithPushnames").buildMentionMap(
              i.mentionedJidList,
              i.groupMentions,
            ),
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[askMetaAi] failed to resolve quoted mention names, forwarding the raw body",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("ask-meta-ai-quoted-mention-name-fail");
        }
        var c = await o("WAWebSendTextMsgChatAction").sendTextMsgToChat(
          n,
          o("WAWebMetaAiForwardedText").composeMetaAiForwardedText(u, l),
          babelHelpers.extends({}, a, { quotedMsg: void 0 }),
        );
        return (
          (c == null ? void 0 : c.messageSendResult) ===
          o("WAWebSendMsgResultAction").SendMsgResult.OK
        );
      }
      var d = await h(t);
      return d ? !0 : f(n, l, a);
    }
    async function h(e) {
      var t = e.chat,
        n = e.options,
        a = e.quotedMsg,
        i = e.text;
      try {
        var l,
          d = await c(),
          m = d.forwardMediaMsg,
          p = await m({
            aiThreadInfo: n.aiThreadInfo,
            appendedText: i,
            chat: t,
            includeCaption: !1,
            msg: a,
            onMsgKeyCreated: n.onMsgKeyCreated,
            pathfinderAccountToken: n.pathfinderAccountToken,
            threadId: (l = n.threadIds) == null ? void 0 : l[0],
          }),
          _ = p.messageSendResult;
        if (_ === o("WAWebSendMsgResultAction").SendMsgResult.OK) return !0;
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[askMetaAi] quoted media send to Meta AI returned ",
                ", keeping the reply quote",
              ])),
            String(_),
          )
          .sendLogs("ask-meta-ai-quoted-media-forward-fail");
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[askMetaAi] failed to forward quoted media to Meta AI, keeping the reply quote",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("ask-meta-ai-quoted-media-forward-fail");
      }
      return !1;
    }
    ((l.shouldForwardAskMetaAiQuotedMsg = d),
      (l.shouldHideAskMetaAiQuotedCaption = p),
      (l.sendAskMetaAiAwareTextMsg = _));
  },
  98,
);
