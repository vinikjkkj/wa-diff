__d(
  "WAWebHatchGroupWithoutActivity",
  [
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebFrontendChatGetters",
    "WAWebLimitSharingUIUtils",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = o("WAWebStateUtils").unproxy(e);
      return s({
        acp2Setting: (t = o("WAWebFrontendChatGetters")).getAcp2Setting(n),
        chatId: n.id,
        groupMetadata: t.getGroupMetadata(n),
        isLocked: o("WAWebChatGetters").getIsLocked(n),
        isParentGroup: t.getIsParentGroup(n),
        isReadOnly: o("WAWebChatGetters").getIsReadOnly(n),
        limitSharing: t.getLimitSharing(n),
      });
    }
    function s(e) {
      var t = e.acp2Setting,
        n = e.chatId,
        r = e.groupMetadata,
        a = e.isLocked,
        i = e.isParentGroup,
        l = e.isReadOnly,
        s = e.limitSharing,
        u = { chatId: n, groupMetadata: r };
      return (
        l ||
        o("WAWebChatGroupUtils").isTerminatedGroupOrNotMemberFor(u) ||
        o("WAWebChatGroupUtils").isSuspendedGroupFor(u) ||
        a ||
        i === !0 ||
        o("WAWebChatGroupUtils").isCommunityAnnouncementGroupFor(u) ||
        o("WAWebLimitSharingUIUtils").isLimitSharingReceiverEnabledFor({
          acp2Setting: t,
          chatId: n,
          limitSharing: s,
        })
      );
    }
    ((l.isHatchGroupWithoutActivity = e),
      (l.isHatchGroupWithoutActivityFor = s));
  },
  98,
);
