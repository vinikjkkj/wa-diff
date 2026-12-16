__d(
  "FalcoLoggerInternalState",
  ["BaseEventEmitter", "FalcoUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e() {
        var e;
        this.queuesMap = new Map();
        var t = (e = o("FalcoUtils")).getEarlyBoundIdentity();
        ((this.observable = new (r("BaseEventEmitter"))()),
          (this.logQueue = e.createQueue("falco_queue_log", t, this.queuesMap)),
          (this.logImmediatelyQueue = e.createQueue(
            "falco_queue_immediately",
            t,
            this.queuesMap,
          )),
          (this.logCriticalQueue = e.createQueue(
            "falco_queue_critical",
            t,
            this.queuesMap,
          )));
      }
      return (
        (e.getInstance = function () {
          return (e.$1 || (e.$1 = new e()), e.$1);
        }),
        e
      );
    })();
    ((e.$1 = null), (l.default = e));
  },
  98,
);
