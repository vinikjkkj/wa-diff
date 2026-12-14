__d(
  "WAWebDeactivatedContactUtils",
  [
    "WAWebChatCollection",
    "WAWebConversationDeprecatedLidChatUtils",
    "WAWebDeactivatedRecentMessageUtils",
    "WAWebDeactivatedVerifiedActiveStore",
    "WAWebLidMigrationUtils",
    "WAWebOutContactCollection",
    "WAWebOutContactInviteGating",
    "WAWebSyncedNonWAContactUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        d(e) &&
        o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
      );
    }
    function s(e) {
      var t;
      if (((t = e.id) == null ? void 0 : t.isRegularUser()) !== !0) return !1;
      var n = o("WAWebSyncedNonWAContactUtils").getDeactivatedChatContact(e);
      return (
        d(n) &&
        !o(
          "WAWebDeactivatedVerifiedActiveStore",
        ).isDeactivatedContactVerifiedActive(
          e.accountLid,
          o("WAWebSyncedNonWAContactUtils").getSyncedNonWAContactId(n),
        ) &&
        !o(
          "WAWebDeactivatedRecentMessageUtils",
        ).hasRecentDeactivatedChatMessage(e) &&
        o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
      );
    }
    function u(e) {
      return e.id.isRegularUser()
        ? o(
            "WAWebConversationDeprecatedLidChatUtils",
          ).isDeprecatedLidChatSendBlocked(e)
          ? o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
          : s(e)
        : !1;
    }
    function c(e) {
      if (e == null || !d(e)) return !1;
      var t = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e.id);
      if (t != null) return s(t);
      var n = e.id.isLid() ? e.id : o("WAWebLidMigrationUtils").toUserLid(e.id);
      return (
        !o(
          "WAWebDeactivatedVerifiedActiveStore",
        ).isDeactivatedContactVerifiedActive(
          n,
          o("WAWebSyncedNonWAContactUtils").getSyncedNonWAContactId(e),
        ) &&
        o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
      );
    }
    function d(e) {
      return o("WAWebSyncedNonWAContactUtils").isSyncedNonWAContact(
        e,
        o("WAWebOutContactCollection").OutContactCollection,
      );
    }
    ((l.getDeactivatedChatContact = o(
      "WAWebSyncedNonWAContactUtils",
    ).getDeactivatedChatContact),
      (l.getSyncedNonWAContactId = o(
        "WAWebSyncedNonWAContactUtils",
      ).getSyncedNonWAContactId),
      (l.isDeactivatedContactInviteEnabled = e),
      (l.isDeactivatedChatBlocked = s),
      (l.isDeactivatedChatReplyBlocked = u),
      (l.isDeactivatedContactCallBlocked = c),
      (l.isSyncedNonWAContact = d));
  },
  98,
);
