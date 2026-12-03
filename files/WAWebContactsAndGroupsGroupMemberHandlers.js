__d(
  "WAWebContactsAndGroupsGroupMemberHandlers",
  [
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsMemberActions",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupParticipantsFlow.react",
    "WAWebInfoFlowStep",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      var a = s(e, n, r),
        i = a.openMember,
        l = a.verifyMember;
      (t ===
        o("WAWebGroupParticipantsFlow.react").ParticipantsFlowStep
          .Participants &&
        o("WAWebContactsAndGroupsLogging").logPeopleAction({
          action: "members_open",
          surface: "details",
          target: "group_info",
        }),
        o(
          "WAWebContactsAndGroupsMemberActions",
        ).searchMembersFromContactsAndGroups(e.id, t, i, l));
    }
    function s(e, t, n) {
      var r = function (r) {
          return n({
            chat: e,
            contact: r,
            step: o("WAWebInfoFlowStep").InfoFlowStep.GroupAgentProfile,
          });
        },
        a = function (a) {
          o("WAWebGroupAgentProfileRouting").getGroupAgentProfileDestination(
            a.id,
            e,
          ) == null
            ? t(a)
            : r(a);
        },
        i = function (r) {
          return n({
            chat: e,
            contact: r,
            step: o("WAWebInfoFlowStep").InfoFlowStep.Verification,
          });
        };
      return { openAgentProfile: r, openMember: a, verifyMember: i };
    }
    ((l.searchGroupMembers = e), (l.getGroupMemberHandlers = s));
  },
  98,
);
