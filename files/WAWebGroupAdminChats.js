__d(
  "WAWebGroupAdminChats",
  ["WAWebChatCollection", "WAWebChatGetters", "WAWebFrontendChatGetters"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = (t = e.groupMetadata) == null ? void 0 : t.participants;
      return n == null || !n.iAmAdmin()
        ? !1
        : o("WAWebChatGetters").getIsGroup(e) &&
            !o("WAWebFrontendChatGetters").getIsCommunity(e) &&
            !o("WAWebFrontendChatGetters").getIsCAG(e) &&
            o("WAWebFrontendChatGetters").getShouldAppearInList(e);
    }
    function s() {
      return o("WAWebChatCollection").ChatCollection.filter(e);
    }
    function u(e, t) {
      var n = new Set(e);
      return (
        e.length === t.length &&
        t.every(function (e) {
          return n.has(e);
        })
      );
    }
    ((l.isAdminGroupChat = e),
      (l.getAdminGroupChats = s),
      (l.haveSameAdminGroupChats = u));
  },
  98,
);
