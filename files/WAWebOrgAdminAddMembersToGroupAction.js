__d(
  "WAWebOrgAdminAddMembersToGroupAction",
  [
    "WALogger",
    "WAWebLidMigrationUtils",
    "WAWebOrgAdminGroupMembership",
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
      var i = a.filter(function (e) {
          return !o("WAWebOrgAdminGroupMembership").isCandidateInOrgAdminGroup(
            n,
            e,
          );
        }),
        l = a.length - i.length;
      if (i.length === 0)
        return {
          addedMemberCount: 0,
          alreadyMemberCount: l,
          failedMemberCount: 0,
          invitedMemberCount: 0,
          runParticipantFollowUp: null,
        };
      try {
        var c = await o(
            "WAWebOrgManagedGroupsRepository",
          ).runOrgManagedGroupsMutation(t, async function (e) {
            var t = e.refreshGroupAfterMutation,
              r = await o(
                "WAWebOrgAdminGroupParticipantsAction",
              ).addOrgGroupCandidatesToGroup(
                n.gid,
                i,
                o("WAWebOrgAdminGroupRequestPacers").addPeoplePacer.waitForTurn,
              );
            return (await t(n.gid), r);
          }),
          d = c.runParticipantFollowUp,
          m = babelHelpers.objectWithoutPropertiesLoose(c, s),
          p = m.participants.filter(function (e) {
            var t = e.code;
            return (
              t !==
              o("WAWebOrgAdminGroupParticipantsAction").ALREADY_MEMBER_CODE
            );
          }),
          _ = m.participants.length - p.length;
        return babelHelpers.extends(
          {},
          o(
            "WAWebOrgAdminGroupParticipantsAction",
          ).getOrgAdminGroupParticipantOutcomeCounts(
            i.length - _,
            babelHelpers.extends({}, m, { participants: p }),
          ),
          {
            addedLIDs: p.flatMap(function (e) {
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
            alreadyMemberCount: l + _,
            runParticipantFollowUp: d,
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
