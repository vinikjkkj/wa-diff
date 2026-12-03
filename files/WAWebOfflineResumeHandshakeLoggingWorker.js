__d(
  "WAWebOfflineResumeHandshakeLoggingWorker",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return {
        logHandshakeT: function (n) {
          return e.fireAndForget("mainthread_offlineResume", "logHandshakeT", {
            durationMs: n,
          });
        },
      };
    }
    i.createOfflineResumeHandshakeLoggingWorker = e;
  },
  66,
);
