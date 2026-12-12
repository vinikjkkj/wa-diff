__d(
  "WAWebEmailInvitesBridgeApi",
  ["JSResourceForInteraction", "WAWebEmailInviteM3Gating"],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebPendingEmailInvitesStore",
      ).__setRef("WAWebEmailInvitesBridgeApi"),
      s = {
        handleGroupEmailInvitesRevoked: function (n) {
          var t = n.clearGroupInvites,
            r = n.groupJid,
            a = n.inviteIds,
            i = e.getModuleIfRequired();
          if (
            !(
              i == null ||
              !o("WAWebEmailInviteM3Gating").isEmailInviteM3Enabled()
            )
          ) {
            if (t) {
              i.clearPendingEmailInvitesOnRoleLoss(r, a);
              return;
            }
            i.removePendingEmailInvites(r, a);
          }
        },
      };
    l.EmailInvitesBridgeApi = s;
  },
  98,
);
