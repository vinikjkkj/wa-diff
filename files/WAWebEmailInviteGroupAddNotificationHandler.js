__d(
  "WAWebEmailInviteGroupAddNotificationHandler",
  ["WAJids", "WAWebBackendApi", "WAWebEmailInviteM3Gating", "WAWebGroupType"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (t.actionType === o("WAWebGroupType").GROUP_ACTIONS.ADD) {
        var n = t.emailInviteId;
        if (
          !(
            n == null ||
            n === "" ||
            !o("WAWebEmailInviteM3Gating").isEmailInviteM3Enabled()
          )
        ) {
          var r = o("WAJids").interpretAndValidateJid(e.toJid());
          r.jidType === "group" &&
            o("WAWebBackendApi").frontendFireAndForget(
              "handleGroupEmailInvitesRevoked",
              { clearGroupInvites: !1, groupJid: r.groupJid, inviteIds: [n] },
            );
        }
      }
    }
    l.notifyEmailInviteAccepted = e;
  },
  98,
);
