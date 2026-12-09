__d(
  "WAWebVoipLocalCallStateStore",
  ["WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("WAWebVoipWaCallEnums").CallState.None,
      s = null;
    function u(t, n) {
      ((e = t), (s = n));
    }
    function c() {
      return e;
    }
    function d() {
      return s;
    }
    ((l.setLocalCallState = u),
      (l.getLocalCallState = c),
      (l.getLocalCallId = d));
  },
  98,
);
