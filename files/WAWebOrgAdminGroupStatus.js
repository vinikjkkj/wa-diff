__d(
  "WAWebOrgAdminGroupStatus",
  [
    "WAWebGroupMetadataCollection",
    "WAWebMiscGatingUtils",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0.8;
    function s(e, t, n) {
      var r,
        o,
        a = n.emailInviteNotSentByGID,
        i = n.outsideGIDs;
      return t === "all"
        ? !0
        : t === "invites_not_sent"
          ? ((r = (o = a.get(e.gid)) == null ? void 0 : o.length) != null
              ? r
              : 0) > 0
          : t === "near_member_limit"
            ? u(e)
            : t === "not_a_member"
              ? i.has(e.gid)
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function u(t) {
      return (
        t.participantCount >= o("WAWebMiscGatingUtils").getGroupSizeLimit() * e
      );
    }
    function c(e) {
      return (
        e.participantCount >= o("WAWebMiscGatingUtils").getGroupSizeLimit()
      );
    }
    function d(e) {
      var t,
        n,
        a =
          (t = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : t.user,
        i = r("WAWebGroupMetadataCollection").get(
          o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
        );
      return a == null ||
        (i == null ? void 0 : i.participants.iAmMember()) === !0
        ? !1
        : i != null && !i.stale && i.participants.length >= e.participantCount
          ? !0
          : o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(
              e,
            ) &&
            ((n = e.participants) == null
              ? void 0
              : n.some(function (e) {
                  var t = e.lid;
                  return t === a;
                })) !== !0;
    }
    ((l.groupHasStatus = s),
      (l.isGroupNearMemberLimit = u),
      (l.isGroupAtMemberLimit = c),
      (l.isViewerOutsideOrgAdminGroup = d));
  },
  98,
);
