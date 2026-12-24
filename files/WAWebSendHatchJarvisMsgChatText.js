__d(
  "WAWebSendHatchJarvisMsgChatText",
  [
    "WAWebFrontendMsgGetters",
    "WAWebMsgCollection",
    "WAWebSendTextMsgChatAction",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = new WeakMap();
    function u(e, t) {
      var n = o("WAWebMsgCollection").MsgCollection.get(e),
        r = n == null ? null : o("WAWebFrontendMsgGetters").getMaybeChat(n);
      n == null ||
        (r == null ? void 0 : r.canSend) !== !0 ||
        c(n) ||
        o("WAWebSendTextMsgChatAction").sendTextMsgToChat(r, t);
    }
    function c(t) {
      var n = s.get(t),
        r = self.performance.now();
      return (s.set(t, r), n != null && r - n < e);
    }
    l.sendHatchJarvisMsgChatText = u;
  },
  98,
);
