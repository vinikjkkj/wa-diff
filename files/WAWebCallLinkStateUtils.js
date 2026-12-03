__d(
  "WAWebCallLinkStateUtils",
  ["WAWebVoipCallStateUtils", "WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null || !e.isCallLink) return !1;
      if (
        e.callLinkState === o("WAWebVoipWaCallEnums").CallLinkState.QueryAcked
      )
        return !0;
      var t = o("WAWebVoipCallStateUtils").isCallConnected(e.getState());
      return d(e) && !t;
    }
    function s(e) {
      if (e == null) return !1;
      var t =
        e.getState() === o("WAWebVoipWaCallEnums").CallState.ConnectedLonely;
      return e.isCallLink && d(e) && t;
    }
    function u(e) {
      return e == null
        ? !1
        : e.isCallLink &&
            d(e) &&
            !o("WAWebVoipCallStateUtils").isCallConnected(e.getState());
    }
    function c(e) {
      return e == null ? !1 : u(e) && !e.isHeldByWaitingRoom();
    }
    function d(e) {
      return (
        e.callLinkState === o("WAWebVoipWaCallEnums").CallLinkState.JoinSent ||
        e.callLinkState === o("WAWebVoipWaCallEnums").CallLinkState.JoinAcked
      );
    }
    ((l.isInCallLinkPreview = e),
      (l.isInCallLinkLobby = s),
      (l.isConnectingToCallLinkLobby = u),
      (l.isConnectingToCallLinkLobbyOutsideWaitingRoom = c));
  },
  98,
);
