__d(
  "WAWebCallWaitingRoomUtils",
  ["WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return o("WAWebVoipWaCallEnums").wireStringToWaitingRoomFilter(t) ===
        o("WAWebVoipWaCallEnums").WaitingRoomFilter.GuestsOnly && n()
        ? !1
        : e;
    }
    l.isWaitingRoomToggleOn = e;
  },
  98,
);
