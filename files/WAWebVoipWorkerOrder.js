__d(
  "WAWebVoipWorkerOrder",
  ["WAWebVoipPthreadWorkerFields"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      if (!(e.length < 2)) {
        for (
          var n = e.length - 1,
            r = n,
            a =
              (t = o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(
                e[n],
              )) != null
                ? t
                : 1 / 0,
            i = 0;
          i < n;
          i++
        ) {
          var l = o("WAWebVoipPthreadWorkerFields").getPthreadWorkerID(e[i]);
          l != null && l < a && ((r = i), (a = l));
        }
        var s = e[r];
        ((e[r] = e[n]), (e[n] = s));
      }
    }
    l.preferOldestPendingWorker = e;
  },
  98,
);
