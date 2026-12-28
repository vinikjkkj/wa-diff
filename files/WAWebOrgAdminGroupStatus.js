__d(
  "WAWebOrgAdminGroupStatus",
  [
    "WATimeUtils",
    "WAWebChatCollection",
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
        i = n.fullGIDs,
        l = n.onlyAdminGIDs,
        s = n.outsideGIDs,
        c = n.quietGIDs;
      return t === "all"
        ? !0
        : t === "at_member_limit"
          ? i.has(e.gid)
          : t === "invites_not_sent"
            ? ((r = (o = a.get(e.gid)) == null ? void 0 : o.length) != null
                ? r
                : 0) > 0
            : t === "near_member_limit"
              ? u(e, i)
              : t === "not_a_member"
                ? s.has(e.gid)
                : t === "only_admin"
                  ? l.has(e.gid)
                  : t === "quiet"
                    ? c.has(e.gid)
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            t,
                        );
                      })();
    }
    function u(t, n) {
      return (
        !n.has(t.gid) &&
        t.participantCount >= o("WAWebMiscGatingUtils").getGroupSizeLimit() * e
      );
    }
    function c(e) {
      return (
        e.participantCount >= o("WAWebMiscGatingUtils").getGroupSizeLimit()
      );
    }
    function d(e) {
      var t;
      if (!c(e)) return !0;
      var n =
        (t = o("WAWebChatCollection").ChatCollection.get(
          o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
        )) == null
          ? void 0
          : t.groupMetadata;
      return (
        n != null &&
        !n.stale &&
        n.participants.iAmMember() &&
        n.participants.length < o("WAWebMiscGatingUtils").getGroupSizeLimit()
      );
    }
    function m(e) {
      return !d(e);
    }
    function p(e) {
      var t,
        n,
        r = o("WAWebOrgAdminGroupChatAction").getOrgAdminGroupChat(e.gid);
      return (
        (r == null ? void 0 : r.t) != null &&
        r.t > 0 &&
        ((t = r.groupMetadata) == null
          ? void 0
          : t.participants.iAmMember()) === !0 &&
        ((n = r.groupMetadata) == null
          ? void 0
          : n.isSuspendedOrTerminated()) !== !0 &&
        !o("useWAWebPowerAdminHubActivityClock").isPowerAdminHubChatActive(
          r,
          o("WATimeUtils").unixTime(),
        )
      );
    }
    function _(e, t) {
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
        : l != null && f(l, e.participantCount)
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
    function f(e, t) {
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
      (l.hasOrgAdminGroupRoom = d),
      (l.isOrgAdminGroupFull = m),
      (l.isOrgAdminGroupQuiet = p),
      (l.isViewerOutsideOrgAdminGroup = _));
  },
  98,
);
