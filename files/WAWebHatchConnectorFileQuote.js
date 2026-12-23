__d(
  "WAWebHatchConnectorFileQuote",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebBotUtils",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebHatchCvmReadOnlyState",
    "WAWebHatchWorkspaceFileName",
    "WAWebMsgKey",
    "WAWebMsgModel",
    "WAWebMsgType",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m;
    async function p(t) {
      var n = t.chat,
        a = t.isComposerOpen,
        i = t.onExitToChat,
        l = t.path,
        p = t.signal;
      try {
        var f = _(n, a());
        if (n == null || f != null)
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connector-file-quote: chat not opened, reason=",
                  "",
                ])),
              f != null ? f : "no_chat",
            ),
            !1
          );
        var y = await g(n, l);
        if (y == null)
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-connector-file-quote: chat not opened, reason=no_file_name",
                  ])),
              )
              .sendLogs("hatch-connector-file-quote-no-file-name"),
            !1
          );
        if (p.aborted)
          return (
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connector-file-quote: chat not opened, reason=viewer_left",
                ])),
            ),
            !1
          );
        var C = _(n, a());
        return C != null
          ? (o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connector-file-quote: chat not opened, reason=",
                  "",
                ])),
              C,
            ),
            !1)
          : (await h(n, y))
            ? (i(), !0)
            : (o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-connector-file-quote: chat not opened, reason=open_refused",
                    ])),
                )
                .sendLogs("hatch-connector-file-quote-open-refused"),
              !1);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connector-file-quote: chat not opened, reason=threw",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-connector-file-quote-threw"),
          !1
        );
      }
    }
    function _(e, t) {
      return e == null
        ? "no_chat"
        : o("WAWebBotUtils").isHatchBot(e.id)
          ? t
            ? o("WAWebHatchCvmReadOnlyState").areHatchVmFeaturesHidden()
              ? "vm_features_hidden"
              : null
            : "composer_closed"
          : "not_muse_chat";
    }
    function f(e) {
      return o("WAWebHatchCvmReadOnlyState").subscribeToHatchCvmReadOnly(e);
    }
    async function g(e, t) {
      var n = o("WAWebHatchWorkspaceFileName").hatchWorkspaceFileName(t);
      if (n.trim() === "") return null;
      var a = await r("WAWebMsgKey").newId(),
        i = new (o("WAWebMsgModel").Msg)({
          body:
            n +
            `
` +
            t,
          from: e.id,
          id: new (r("WAWebMsgKey"))({ fromMe: !1, id: a, remote: e.id }),
          t: o("WATimeUtils").unixTime(),
          to: o("WAWebUserUtils").getMeUserOrThrow(),
          type: o("WAWebMsgType").MSG_TYPE.CHAT,
        });
      return (i.senderObj != null && i.stopListening(i.senderObj), i);
    }
    async function h(e, t) {
      var n = e.composeQuotedMsg;
      if (((e.composeQuotedMsg = t), e.active))
        return (o("WAWebComposeBoxActions").ComposeBoxActions.focus(e), !0);
      var r = !1;
      try {
        r = await o("WAWebCmd").Cmd.openChatBottom({
          chat: e,
          chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.ContactInfo,
        });
      } finally {
        !r && e.composeQuotedMsg === t && (e.composeQuotedMsg = n);
      }
      return r;
    }
    ((l.askHatchMuseToEditConnectorFile = p),
      (l.getHatchConnectorFileQuoteBlock = _),
      (l.subscribeToHatchConnectorFileQuoteBlock = f),
      (l.createHatchConnectorFileQuote = g));
  },
  98,
);
