__d(
  "WAWebOrgAdminAddPeopleToGroupAction",
  [
    "WAWebOrgAdminAddMembersToGroupAction",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgManagedGroupEmailInvites",
    "WAWebOrgManagedGroupsRepository",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r,
        a = new Set(
          (r = t.participants) == null
            ? void 0
            : r.map(function (e) {
                return e.lid;
              }),
        ),
        i = function (t) {
          var e = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            t,
          );
          return (
            o(
              "WAWebOrgAdminGroupParticipantsAction",
            ).canAddOrgGroupCandidateDirectly(t) ||
            (e != null && a.has(e))
          );
        },
        l = n.filter(i),
        s = n
          .filter(function (e) {
            return !i(e);
          })
          .flatMap(
            o("WAWebOrgManagedGroupEmailInvites").getEmailInviteRosterEntryIDs,
          ),
        u = await o(
          "WAWebOrgAdminAddMembersToGroupAction",
        ).addOrgAdminMembersToGroup(e, t, l),
        c = new Set(
          await o("WAWebOrgManagedGroupEmailInvites").sendEmailInvites(
            e,
            t.gid,
            s,
          ),
        );
      o("WAWebOrgManagedGroupsRepository").recordOrgManagedGroupEmailInvites(
        e,
        t.gid,
        n,
        c,
      );
      var d = s.filter(function (e) {
          return !c.has(e);
        }),
        m = n.length - l.length - d.length;
      return {
        emailedRosterEntryIDs: d,
        result:
          u == null
            ? null
            : babelHelpers.extends({}, u, {
                failedMemberCount: u.failedMemberCount + m,
              }),
      };
    }
    l.addPeopleToGroup = e;
  },
  98,
);
