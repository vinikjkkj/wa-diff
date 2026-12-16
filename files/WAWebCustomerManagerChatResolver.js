__d(
  "WAWebCustomerManagerChatResolver",
  [
    "WAWebChatCollection",
    "WAWebCustomerManagerChatJid",
    "WAWebLidMigrationUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebCustomerManagerChatJid").toChatJidOrNull(e);
      return t == null
        ? null
        : { chatJid: t, wid: o("WAWebWidFactory").createWid(String(t)) };
    }
    function s(e) {
      var t = o("WAWebChatCollection").ChatCollection.get(e.chatJid);
      return t != null ? t : c(e.wid);
    }
    function u(t) {
      var n = o("WAWebChatCollection").ChatCollection.get(t);
      if (n != null) return n;
      var r = e(String(t));
      return r == null ? null : c(r.wid);
    }
    function c(e) {
      var t = e.isUser() ? o("WAWebLidMigrationUtils").toUserLid(e) : null;
      return t != null
        ? o("WAWebChatCollection").ChatCollection.getChatByAccountLid(t)
        : null;
    }
    ((l.prepareCustomerManagerChatLookup = e),
      (l.resolvePreparedCustomerManagerChat = s),
      (l.resolveCustomerManagerChat = u));
  },
  98,
);
