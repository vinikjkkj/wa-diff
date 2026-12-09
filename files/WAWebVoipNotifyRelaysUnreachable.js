__d(
  "WAWebVoipNotifyRelaysUnreachable",
  ["WAWebBackendApi", "WAWebVoipLocalCallStateStore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("WAWebVoipLocalCallStateStore").getLocalCallId();
      t != null &&
        o("WAWebBackendApi").frontendFireAndForget("handleRelaysUnreachable", {
          areRelaysUnreachable: e,
          callId: t,
        });
    }
    l.notifyRelaysUnreachable = e;
  },
  98,
);
