__d(
  "WAWebOrgAdminGroupStatus",
  [
    "WATimeUtils",
    "WAWebGroupMetadataCollection",
    "WAWebMiscGatingUtils",
    "WAWebOrgAdminGroupChatAction",
    "WAWebOrgAdminGroupMembers",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "useWAWebPowerAdminHubActivityClock",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0.8;
    function s(e, t, n) {
      var r,
        o,
        a = n.emailInviteNotSentByGID,
        i = n.onlyAdminGIDs,
        l = n.outsideGIDs,
        s = n.quietGIDs;
      return t === "all"
        ? !0
        : t === "at_member_limit"
          ? c(e)
          : t === "invites_not_sent"
            ? ((r = (o = a.get(e.gid)) == null ? void 0 : o.length) != null
                ? r
                : 0) > 0
            : t === "near_member_limit"
              ? u(e)
              : t === "not_a_member"
                ? l.has(e.gid)
                : t === "only_admin"
                  ? i.has(e.gid)
                  : t === "quiet"
                    ? s.has(e.gid)
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })();
    }
    function u(t) {
      return (
        !c(t) &&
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
        n = o("WAWebOrgAdminGroupChatAction").getOrgAdminGroupChat(e.gid);
      return (
        (n == null ? void 0 : n.t) != null &&
        n.t > 0 &&
        ((t = n.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0 &&
        !o("useWAWebPowerAdminHubActivityClock").isPowerAdminHubChatActive(
          n,
          o("WATimeUtils").unixTime(),
        )
      );
    }
    function m(e, t) {
      var n,
        a,
        i =
          (n = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
            ? void 0
            : n.user,
        l = r("WAWebGroupMetadataCollection").get(
          o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
        );
      return i == null ||
        (l == null ? void 0 : l.participants.iAmMember()) === !0
        ? !1
        : l != null && p(l, e.participantCount)
          ? !0
          : (o("WAWebOrgAdminGroupMembers").isOrgAdminGroupMemberListComplete(
              e,
            ) ||
              (t && l == null)) &&
            ((a = e.participants) == null
              ? void 0
              : a.some(function (e) {
                  var t = e.lid;
                  return t === i;
                })) !== !0;
    }
    function p(e, t) {
      var n = e.participants,
        r = e.pastParticipants,
        a = e.stale;
      return (
        r.some(function (e) {
          var t = e.id;
          return o("WAWebUserUtils").isMeAccount(t);
        }) ||
        (!a && n.length >= t)
      );
    }
    ((l.groupHasStatus = s),
      (l.isGroupNearMemberLimit = u),
      (l.isGroupAtMemberLimit = c),
      (l.isOrgAdminGroupQuiet = d),
      (l.isViewerOutsideOrgAdminGroup = m));
  },
  98,
);
