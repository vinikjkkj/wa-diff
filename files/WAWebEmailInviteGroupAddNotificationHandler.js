__d(
  "WAWebEmailInviteGroupAddNotificationHandler",
  [
    "WAWebBackendApi",
    "WAWebEmailInviteM3Gating",
    "WAWebGroupType",
    "WAWebWidToJid",
    "isStringNotNullAndNotWhitespaceOnly",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
        var n = t.emailInviteId;
        !r("isStringNotNullAndNotWhitespaceOnly")(n) ||
          !o("WAWebEmailInviteM3Gating").isEmailInviteM3Enabled() ||
          !e.isGroup() ||
          o("WAWebBackendApi").frontendFireAndForget(
            "handleGroupEmailInvitesRevoked",
            {
              clearGroupInvites: !1,
              groupJid: o("WAWebWidToJid").widToGroupJid(e),
              inviteIds: [n],
            },
          );
      }
    }
    l.notifyEmailInviteAccepted = e;
  },
  98,
);
