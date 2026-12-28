__d(
  "WAWebOrgAdminGroupMembership",
  [
    "WAWebChatCollection",
    "WAWebLidMigrationUtils",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgMemberLidEligibility",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebOrgMemberLidEligibility").parseWAWebOrgMemberLidUser(
        o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(t),
      );
      return n != null && u(e, n);
    }
    function s(e, t) {
      var n,
        r,
        a = o("WAWebOrgMemberLidEligibility").parseWAWebOrgMemberLidUser(
          o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(t),
        );
      if (a == null || !u(e, a)) return !1;
      var i = (n = c(e.gid)) == null ? void 0 : n.participants;
      if (i != null && i.userIsMember(a)) return i.userIsAdmin(a);
      var l =
        (r = e.participants) == null
          ? void 0
          : r.find(function (e) {
              return e.lid === a.user;
            });
      return (
        (l == null ? void 0 : l.role) === "ADMIN" ||
        (l == null ? void 0 : l.role) === "SUPERADMIN"
      );
    }
    function u(e, t) {
      var n = e.gid,
        r = e.participants,
        o = c(n);
      return (
        (o == null ? void 0 : o.participants.userIsMember(t)) === !0 ||
        ((r == null
          ? void 0
          : r.some(function (e) {
              return e.lid === t.user;
            })) === !0 &&
          !d(o, t))
      );
    }
    function c(e) {
      var t;
      return (t = o("WAWebChatCollection").ChatCollection.get(
        o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e),
      )) == null
        ? void 0
        : t.groupMetadata;
    }
    function d(e, t) {
      return (
        e != null &&
        e.participants.iAmMember() &&
        e.pastParticipants.some(function (e) {
          var n,
            r = e.id;
          return (
            r.isUser() &&
            ((n = o("WAWebLidMigrationUtils").toUserLid(r)) == null
              ? void 0
              : n.equals(t)) === !0
          );
        })
      );
    }
    ((l.isCandidateInOrgAdminGroup = e),
      (l.isCandidateAdminOfOrgAdminGroup = s),
      (l.isMemberOfOrgAdminGroup = u));
  },
  98,
);
