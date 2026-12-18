__d(
  "WAWebVoipWorkerTargets",
  ["WAWebVoipWaCallEnums"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 10,
      s = 12,
      u = 14,
      c = 1;
    function d(e) {
      try {
        return +!e.usesSharedAudio() + Number(e.hasTransportWorker());
      } catch (e) {
        return 0;
      }
    }
    function m(e, t, n) {
      return t ? (n ? u : u + d(e)) : s;
    }
    function p(t, n, r) {
      return n === o("WAWebVoipWaCallEnums").CallState.Calling
        ? r
          ? u - c + d(t)
          : s
        : n === o("WAWebVoipWaCallEnums").CallState.ReceivedCall && r
          ? e + d(t)
          : 0;
    }
    ((l.SETUP_TOTAL = e), (l.mediaTarget = m), (l.previewTarget = p));
  },
  98,
);
