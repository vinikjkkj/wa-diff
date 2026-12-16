__d(
  "WAWebOpenGroupMembersFromChat",
  [
    "WAWebGroupMembersRequestsTabResources",
    "WAWebGroupParticipantsFlow.react",
    "WAWebModalManager",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.chatId,
        n = e.initialFocus,
        r = e.initialTab,
        a = r === void 0 ? "members" : r,
        i = e.initialViewState;
      (a === "requests" &&
        o(
          "WAWebGroupMembersRequestsTabResources",
        ).preloadGroupMembersRequestsTab(),
        o("WAWebModalManager").ModalManager.open(
          s.jsx(o("WAWebGroupParticipantsFlow.react").GroupParticipantsFlow, {
            chatId: t,
            initialFocus: n,
            initialMembersTab: a,
            initialStep: o("WAWebGroupParticipantsFlow.react")
              .ParticipantsFlowStep.Participants,
            initialViewState: i,
            onContactInfo: null,
            onVerification: null,
          }),
          { transition: "modal-flow" },
        ));
    }
    l.default = u;
  },
  98,
);
