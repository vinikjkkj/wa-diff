__d(
  "WAWebVoipVideoCallUnknownUserLogContext",
  ["WAWebVoipCallStateUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.callState,
        n = e.isGroupCall,
        r = e.isOutgoingCall,
        a = e.isPeerVideoMuted;
      return t == null
        ? null
        : o("WAWebVoipCallStateUtils").isCallActive(t)
          ? !n && a
            ? "in_call"
            : null
          : o("WAWebVoipCallStateUtils").isCallOutgoingForRole(t, r)
            ? null
            : o("WAWebVoipCallStateUtils").isCallIncomingForRole(t, r)
              ? "call_incoming"
              : "in_call";
    }
    l.getVideoCallUnknownUserLogContext = e;
  },
  98,
);
