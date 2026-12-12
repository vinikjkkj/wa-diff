__d(
  "WAWebMexGroupEmailInvitesRevokeNotificationHandler",
  ["WAJids", "WALogger", "WAWebBackendApi", "WAWebEmailInviteM3Gating"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var r = n.xwa2_notify_group_on_email_invites_revoke;
      if (r != null) {
        var a = u(r.reason),
          i = c(r.invites);
        if (
          !(!a && i.length === 0) &&
          o("WAWebEmailInviteM3Gating").isEmailInviteM3Enabled()
        ) {
          var l = d(t.from);
          if (l == null) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[mex][email-invites] revoke notification missing valid group jid",
                  ])),
              )
              .tags("mex")
              .sendLogs("mex-group-email-invites-revoke-invalid-group");
            return;
          }
          o("WAWebBackendApi").frontendFireAndForget(
            "handleGroupEmailInvitesRevoked",
            { clearGroupInvites: a, groupJid: l, inviteIds: i },
          );
        }
      }
    }
    function u(e) {
      return e === "CREATOR_LOST_PRIVILEGE" || e === "COMMUNITY_LINKED";
    }
    function c(e) {
      if (e == null) return [];
      var t = new Set();
      for (var n of e) {
        var r = n == null ? void 0 : n.invite_id;
        r != null && r !== "" && t.add(r);
      }
      return Array.from(t);
    }
    function d(e) {
      var t = o("WAJids").interpretAndValidateJid(e.toString());
      return t.jidType === "group" ? t.groupJid : null;
    }
    l.mexHandleGroupEmailInvitesRevoke = s;
  },
  98,
);
