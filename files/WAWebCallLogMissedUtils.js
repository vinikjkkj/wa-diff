__d(
  "WAWebCallLogMissedUtils",
  [
    "WAWebCallLogMsgData.flow",
    "WAWebMsgGetters",
    "WAWebUserUtils",
    "WAWebVoipWaCallEnums",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e == null || e.length === 0
        ? !1
        : e.some(function (e) {
            var t = e.outcome,
              n = e.participant;
            return (
              t === o("WAWebVoipWaCallEnums").CallParticipantState.Connected &&
              o("WAWebUserUtils").isMeAccount(n)
            );
          });
    }
    function s(e, t, n, r, a) {
      return (
        (e || !t) &&
        !n &&
        r !== o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere &&
        (a == null ||
          a === o("WAWebCallLogMsgData.flow").CallOutcome.Missed ||
          a === o("WAWebCallLogMsgData.flow").CallOutcome.Rejected ||
          a === o("WAWebCallLogMsgData.flow").CallOutcome.Canceled)
      );
    }
    function u(t) {
      var n = o("WAWebMsgGetters").getCallOutcome(t),
        r = o("WAWebMsgGetters").getFinalCallOutcome(t),
        a =
          n === o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing &&
          r !== o("WAWebCallLogMsgData.flow").CallOutcome.Completed;
      return (
        !a &&
        s(
          o("WAWebMsgGetters").getIsMissedCall(t),
          e(o("WAWebMsgGetters").getCallParticipants(t)),
          o("WAWebMsgGetters").getIsSentByMe(t),
          n,
          r,
        )
      );
    }
    ((l.getIsSelfConnected = e),
      (l.getIsMissedCallOrNotConnected = s),
      (l.getIsCallLogOutcomeMissed = u));
  },
  98,
);
