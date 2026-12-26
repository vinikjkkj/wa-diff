__d(
  "WAWebOrgAdminGroupInvitesNotSent",
  [
    "WAWebGroupMetadataCollection",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return e.flatMap(function (e) {
        var n = t.get(e.gid);
        return n == null || n.length === 0 ? [] : [{ group: e, people: n }];
      });
    }
    function s(e) {
      return e.reduce(function (e, t) {
        var n = t.people;
        return e + n.length;
      }, 0);
    }
    function u(e, t, n) {
      var r = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(n);
      return (
        r != null &&
        ((t == null
          ? void 0
          : t.some(function (e) {
              return e.lid === r;
            })) === !0 ||
          c(e, r))
      );
    }
    function c(e, t) {
      var n = r("WAWebGroupMetadataCollection").get(
        o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e),
      );
      if (n == null) return !1;
      try {
        return n.participants.userIsMember(
          o("WAWebWidFactory").createUserLidOrThrow(t, "lid"),
        );
      } catch (e) {
        return !1;
      }
    }
    ((l.getGroupInvitesNotSent = e),
      (l.countInvitesNotSent = s),
      (l.isInOrgAdminGroup = u));
  },
  98,
);
