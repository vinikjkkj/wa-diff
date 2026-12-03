__d(
  "WAWebVoipActionRingParticipant",
  [
    "WAWebCallUserJourneyInCallAction",
    "WAWebCallUserJourneyLogger",
    "WAWebVoipInviteToCall",
    "WAWebWamEnumSubSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      (o("WAWebCallUserJourneyInCallAction").logInCallAction(
        o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
          .RING_PARTICIPANT,
        o("WAWebWamEnumSubSurface").SUB_SURFACE.PARTICIPANT_LIST,
      ),
        o("WAWebVoipInviteToCall").inviteToCall(e, { isRering: !0 }));
    }
    l.ringParticipantFromCall = e;
  },
  98,
);
