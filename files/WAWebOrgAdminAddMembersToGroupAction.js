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
      u = "200";
    async function c(t, n, a) {
      var i,
        l = new Set(
          (i = n.participants) == null
            ? void 0
            : i.map(function (e) {
                return e.lid;
              }),
        ),
        c = a.filter(function (e) {
          var t = o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(
            e,
          );
          return t == null || !l.has(t);
        }),
        d = a.length - c.length;
      if (c.length === 0)
        return {
          addedMemberCount: 0,
          alreadyMemberCount: d,
          failedMemberCount: 0,
          invitedMemberCount: 0,
          runParticipantFollowUp: null,
        };
      try {
        var m = await o(
            "WAWebOrgManagedGroupsRepository",
          ).runOrgManagedGroupsMutation(t, async function (e) {
            var t = e.refreshGroupAfterMutation,
              r = await o(
                "WAWebOrgAdminGroupParticipantsAction",
              ).addOrgGroupCandidatesToGroup(
                n.gid,
                c,
                o("WAWebOrgAdminGroupRequestPacers").addPeoplePacer.waitForTurn,
              );
            return (await t(n.gid), r);
          }),
          p = m.runParticipantFollowUp,
          _ = babelHelpers.objectWithoutPropertiesLoose(m, s),
          f = _.participants.filter(function (e) {
            var t = e.code;
            return (
              t !==
              o("WAWebOrgAdminGroupParticipantsAction").ALREADY_MEMBER_CODE
            );
          }),
          g = _.participants.length - f.length;
        return babelHelpers.extends(
          {},
          o(
            "WAWebOrgAdminGroupParticipantsAction",
          ).getOrgAdminGroupParticipantOutcomeCounts(
            c.length - g,
            babelHelpers.extends({}, _, { participants: f }),
          ),
          {
            addedLIDs: f.flatMap(function (e) {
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
            alreadyMemberCount: d + g,
            runParticipantFollowUp: p,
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
    l.addOrgAdminMembersToGroup = c;
  },
  98,
);
