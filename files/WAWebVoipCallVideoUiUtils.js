__d(
  "WAWebVoipCallVideoUiUtils",
  ["WAWebVoipVideoStateUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = e.getParticipantVideoState(t);
      return n == null ? !0 : o("WAWebVoipVideoStateUtils").isVideoMuted(n);
    }
    l.isParticipantVideoMuted = e;
  },
  98,
);
