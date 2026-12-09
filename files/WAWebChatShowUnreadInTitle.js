__d(
  "WAWebChatShowUnreadInTitle",
  [
    "WAWebBotFrontendGating",
    "WAWebBotUtils",
    "WAWebChatGetters",
    "WAWebFrontendChatGetters",
    "WAWebGroupMetadataTypeUtils",
    "WAWebGroupType",
    "WAWebMsgGetters",
    "WAWebNotificationHelpers",
    "cr:27442",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t =
        !!e.muteExpiration ||
        (n("cr:27442") == null
          ? void 0
          : n("cr:27442").areMessagesSilenced()) === !0;
      if (e.archive) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (e.isLocked) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (o("WAWebBotUtils").isHiddenBotWid(e.id)) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (o("WAWebBotFrontendGating").isBotChatUnavailable(e.id)) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (o("WAWebFrontendChatGetters").getOptimisticUnreadCount(e) <= 0) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (!o("WAWebChatGetters").getIsGroup(e)) {
        e.showUnreadInTitle = !t;
        return;
      }
      if (
        o("WAWebGroupMetadataTypeUtils").getMaybeGroupType(e.groupMetadata) ===
        o("WAWebGroupType").GroupType.COMMUNITY
      ) {
        e.showUnreadInTitle = !1;
        return;
      }
      if (!t) {
        e.showUnreadInTitle = !0;
        return;
      }
      if (!e.msgs || e.msgs.length === 0) {
        e.showUnreadInTitle = !1;
        return;
      }
      for (
        var r = !1,
          a = e.msgs,
          i = o("WAWebFrontendChatGetters").getOptimisticUnreadCount(e),
          l = Math.max(0, a.length - i);
        l < a.length;
        l++
      ) {
        var s = e.msgs.at(l);
        if (s && o("WAWebNotificationHelpers").isMeUserMentionedOrQuoted(s)) {
          var u = o("WAWebMsgGetters").getSender(s),
            c = u != null ? e.getCollection().get(u) : null;
          if (!c || !c.muteExpiration) {
            r = !0;
            break;
          }
        }
      }
      e.showUnreadInTitle = r;
    }
    l.computeShowUnreadInTitle = e;
  },
  98,
);
