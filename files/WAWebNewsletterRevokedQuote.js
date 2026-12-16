__d(
  "WAWebNewsletterRevokedQuote",
  ["WAWebMsgKey", "WAWebMsgType", "WAWebUserUtils", "WAWebViewMode.flow"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.channel,
        n = e.quotedStanzaID;
      return {
        id: new (r("WAWebMsgKey"))({ remote: t, fromMe: !1, id: n }),
        from: t,
        to: o("WAWebUserUtils").getMeUserOrThrow(),
        type: o("WAWebMsgType").MSG_TYPE.REVOKED,
        kind: o("WAWebMsgType").MsgKind.RevokedMessage,
        subtype: "admin",
        revokeSender: t,
        viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
        count: null,
      };
    }
    l.createNewsletterRevokedQuote = e;
  },
  98,
);
