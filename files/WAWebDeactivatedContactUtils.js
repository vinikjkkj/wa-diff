__d(
  "WAWebDeactivatedContactUtils",
  [
    "WAWebConversationDeprecatedLidChatUtils",
    "WAWebOutContactCollection",
    "WAWebOutContactInviteGating",
    "WAWebSyncedNonWAContactUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        u(e) &&
        o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
      );
    }
    function s(e) {
      return !e.id.isRegularUser() ||
        !o("WAWebOutContactInviteGating").isInviteDeactivatedUserWebEnabled()
        ? !1
        : o(
            "WAWebConversationDeprecatedLidChatUtils",
          ).isDeprecatedLidChatSendBlocked(e) ||
            u(o("WAWebSyncedNonWAContactUtils").getDeactivatedChatContact(e));
    }
    function u(e) {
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
      (l.isDeactivatedChatReplyBlocked = s),
      (l.isSyncedNonWAContact = u));
  },
  98,
);
