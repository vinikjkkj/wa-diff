__d(
  "WAWebOrgAdminPeopleToAddToGroup",
  ["WAWebOrgAdminGroupCandidate", "WAWebUserUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebUserUtils").getMeLidUserOrThrow().user;
      return {
        addableMembers: e.filter(function (e) {
          var t = e.lid;
          return t !== n;
        }),
        addableRosterEntries: t.filter(function (e) {
          return (
            e.memberLID !== n &&
            o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate(
              o("WAWebOrgAdminGroupCandidate").rosterEntryToGroupCandidate(e),
            )
          );
        }),
      };
    }
    l.getOrgAdminPeopleToAddToGroup = e;
  },
  98,
);
