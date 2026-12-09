__d(
  "IGDAWMainWebWorker",
  [
    "CurrentWorkerMessagePort",
    "FalcoLoggerTransports",
    "IGDAWMainWebWorkerConfig",
    "IGDBackend",
    "MAWCommonMainWebWorker",
    "WorkerBridgeAdaptor",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      self.Env = self.Env || {};
      var e = new (r("WorkerBridgeAdaptor"))(
        o("CurrentWorkerMessagePort").getMessagePort(),
        "IGDAWMainWebWorker",
      );
      (o("MAWCommonMainWebWorker").initWorker({
        config: o("IGDAWMainWebWorkerConfig").waConfig,
        currentWorker: e,
        initBackend: o("IGDBackend").startIGDBackend,
      }),
        o("FalcoLoggerTransports").attach());
    }
    l.default = e;
  },
  98,
);
