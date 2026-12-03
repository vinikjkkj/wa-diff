__d(
  "WAWebContactsAndGroupsMemberActions",
  [
    "WALogger",
    "WAWebContactsAndGroupsCommunityAnnouncementGroup",
    "WAWebGroupMemberListLogger",
    "WAWebGroupParticipantsFlow.react",
    "WAWebModalManager",
    "WAWebOpenAddParticipantModalFlow",
    "WAWebReachoutTimelockRestrictedModalLoadable",
    "WAWebReachoutTimelockUtils",
    "WAWebWamEnumAddMembersEntrypointType",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c(e) {
      var t;
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()) {
        o("WAWebModalManager").ModalManager.open(
          u.jsx(
            o("WAWebReachoutTimelockRestrictedModalLoadable")
              .ReachoutTimelockRestrictedModalLoadable,
            {},
          ),
        );
        return;
      }
      var n = e.groupMetadata;
      n != null &&
        o("WAWebOpenAddParticipantModalFlow").openAddParticipantModalFlow({
          chat: e,
          communityName:
            (t = n.getParentGroupChat()) == null ? void 0 : t.formattedTitle,
          entryPoint: o("WAWebWamEnumAddMembersEntrypointType")
            .ADD_MEMBERS_ENTRYPOINT_TYPE.GROUP_ADD_MEMBER_ENTRY_POINT_OTHER,
          groupMetadata: n,
          reopenAddGroupFlowCallback: function () {
            return c(e);
          },
        });
    }
    function d(t) {
      if (o("WAWebReachoutTimelockUtils").isUserReachoutTimelocked()) {
        o("WAWebModalManager").ModalManager.open(
          u.jsx(
            o("WAWebReachoutTimelockRestrictedModalLoadable")
              .ReachoutTimelockRestrictedModalLoadable,
            {},
          ),
        );
        return;
      }
      var n = o(
        "WAWebContactsAndGroupsCommunityAnnouncementGroup",
      ).getCommunityAnnouncementGroupChat(t.groupMetadata);
      if (n == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[contacts-and-groups] add community members skipped, no announcement group",
            ])),
        );
        return;
      }
      o("WAWebOpenAddParticipantModalFlow").openAddParticipantModalFlow({
        chat: n.chat,
        communityName: t.formattedTitle,
        entryPoint: o("WAWebWamEnumAddMembersEntrypointType")
          .ADD_MEMBERS_ENTRYPOINT_TYPE.GROUP_ADD_MEMBER_ENTRY_POINT_OTHER,
        groupMetadata: n.groupMetadata,
        reopenAddGroupFlowCallback: function () {
          return d(t);
        },
      });
    }
    function m(e, t, n, r) {
      (t ===
        o("WAWebGroupParticipantsFlow.react").ParticipantsFlowStep
          .Participants &&
        o("WAWebGroupMemberListLogger").logGroupParticipantsFlowOpen(
          e,
          "contacts_and_groups",
        ),
        o("WAWebModalManager").ModalManager.open(
          u.jsx(o("WAWebGroupParticipantsFlow.react").GroupParticipantsFlow, {
            chatId: e,
            initialStep: t,
            onContactInfo: n,
            onVerification: r,
          }),
          { transition: "modal-flow" },
        ));
    }
    ((l.addMembersFromContactsAndGroups = c),
      (l.addCommunityMembersFromContactsAndGroups = d),
      (l.searchMembersFromContactsAndGroups = m));
  },
  98,
);
