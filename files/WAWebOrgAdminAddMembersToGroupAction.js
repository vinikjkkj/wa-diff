__d(
  "WAWebOrgAdminAddMembersToGroupAction",
  [
    "WALogger",
    "WAWebLidMigrationUtils",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminGroupRequestPacers",
    "WAWebOrgManagedGroupsRepository",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = ["runParticipantFollowUp"],
      u = "200",
      c = "409";
    async function d(t, n, a) {
      var i,
        l = new Set(
          (i = n.participants) == null
            ? void 0
            : i.map(function (e) {
                return e.lid;
              }),
        ),
        d = a.filter(function (e) {
          var t = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            e,
          );
          return t == null || !l.has(t);
        }),
        m = a.length - d.length;
      if (d.length === 0)
        return {
          addedMemberCount: 0,
          alreadyMemberCount: m,
          failedMemberCount: 0,
          invitedMemberCount: 0,
          runParticipantFollowUp: null,
        };
      try {
        var p = await o(
            "WAWebOrgManagedGroupsRepository",
          ).runOrgManagedGroupsMutation(t, async function (e) {
            var t = e.refreshGroupAfterMutation,
              r = await o(
                "WAWebOrgAdminGroupParticipantsAction",
              ).addOrgGroupCandidatesToGroup(
                n.gid,
                d,
                o("WAWebOrgAdminGroupRequestPacers").addPeoplePacer.waitForTurn,
              );
            return (await t(n.gid), r);
          }),
          _ = p.runParticipantFollowUp,
          f = babelHelpers.objectWithoutPropertiesLoose(p, s),
          g = f.participants.filter(function (e) {
            var t = e.code;
            return t !== c;
          }),
          h = f.participants.length - g.length;
        return babelHelpers.extends(
          {},
          o(
            "WAWebOrgAdminGroupParticipantsAction",
          ).getOrgAdminGroupParticipantOutcomeCounts(
            d.length - h,
            babelHelpers.extends({}, f, { participants: g }),
          ),
          {
            addedLIDs: g.flatMap(function (e) {
              var t,
                n,
                r = e.code,
                a = e.userWid;
              return r === u
                ? (t =
                    (n = o("WAWebLidMigrationUtils").toUserLid(a)) == null
                      ? void 0
                      : n.user) != null
                  ? t
                  : []
                : [];
            }),
            alreadyMemberCount: m + h,
            runParticipantFollowUp: _,
          },
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] adding members to a group failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-add-members-to-group-failed"),
          null
        );
      }
    }
    l.addOrgAdminMembersToGroup = d;
  },
  98,
);
