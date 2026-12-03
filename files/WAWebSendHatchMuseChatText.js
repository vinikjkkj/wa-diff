__d(
  "WAWebSendHatchMuseChatText",
  [
    "WALogger",
    "WAWebBotUtils",
    "WAWebFindChatAction",
    "WAWebHatchAccountSnapshot",
    "WAWebSendTextMsgChatAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t, n, a) {
      var i = o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot();
      if (i == null)
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-muse-chat-text: not sent, Muse is unlinked",
              ])),
          ),
          null
        );
      var l = await o("WAWebFindChatAction").findOrCreateLatestChat(
          o("WAWebBotUtils").HATCH_BOT_FBID_WID,
          n,
        ),
        c = l.chat;
      return (a == null ? void 0 : a.aborted) === !0
        ? null
        : o("WAWebHatchAccountSnapshot").isSameHatchAccount(
              i,
              o("WAWebHatchAccountSnapshot").readHatchAccountSnapshot(),
            )
          ? (o("WAWebSendTextMsgChatAction")
              .sendTextMsgToChat(c, t)
              .catch(function (e) {
                o("WALogger")
                  .WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-muse-chat-text/send-threw",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("hatch-muse-chat-text-send-threw");
              }),
            c)
          : (o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-muse-chat-text: not sent, account or channel changed",
                ])),
            ),
            null);
    }
    l.sendHatchMuseChatText = c;
  },
  98,
);
