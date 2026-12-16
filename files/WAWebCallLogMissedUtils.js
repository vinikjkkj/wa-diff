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
    function s(e) {
      var t = e.callOutcome,
        n = e.finalCallOutcome,
        r = e.isMissedCall,
        a = e.isSelfConnected,
        i = e.isSentByMe;
      return (
        (r || !a) &&
        !i &&
        t !== o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere &&
        (n == null ||
          n === o("WAWebCallLogMsgData.flow").CallOutcome.Missed ||
          n === o("WAWebCallLogMsgData.flow").CallOutcome.Rejected ||
          n === o("WAWebCallLogMsgData.flow").CallOutcome.Canceled)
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
        s({
          callOutcome: n,
          finalCallOutcome: r,
          isMissedCall: o("WAWebMsgGetters").getIsMissedCall(t),
          isSelfConnected: e(o("WAWebMsgGetters").getCallParticipants(t)),
          isSentByMe: o("WAWebMsgGetters").getIsSentByMe(t),
        })
      );
    }
    ((l.getIsSelfConnected = e),
      (l.getIsMissedCallOrNotConnected = s),
      (l.getIsCallLogOutcomeMissed = u));
  },
  98,
);
