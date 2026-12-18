__d(
  "WAWebVoipCleanupHandoff",
  [
    "WAWebAICrashAnnotationGate",
    "WAWebLogForCrash",
    "WAWebVoipMainThreadLockODS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "wa:voipCleanup";
    function s(t) {
      var n = t.arm,
        r = t.offload;
      (o("WAWebVoipMainThreadLockODS").logMainThreadLockReached(
        "fs_cleanup",
        n,
      ),
        o("WAWebAICrashAnnotationGate").runAICrashAnnotation(e, function () {
          var t = r ? "offload" : "main",
            a = "v1|" + n + "|" + t + "|" + Date.now();
          o("WAWebLogForCrash").logForCrash(e, a, { immediateFlush: !0 });
        }));
    }
    l.recordCleanupHandoff = s;
  },
  98,
);
