__d(
  "MAWMainWebWorker",
  [
    "CurrentWorkerMessagePort",
    "FalcoLoggerTransports",
    "MAWLowLevelApiImpl",
    "MAWMainWebWorkerConfig",
    "MAWSetupAllDatabases",
    "MAWWorkerEBDeps",
    "WABridge",
    "WADynamicRouterSync",
    "WorkerBridgeAdaptor",
    "cr:11659",
    "cr:11660",
    "cr:16423",
    "cr:18578",
    "cr:4446",
    "cr:752",
    "gkx",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (e = n("cr:752")) != null ? e : n("cr:11660"),
      d = (s = n("cr:18578")) != null ? s : n("cr:16423"),
      m = !((u = r("gkx")("30513")) != null && u);
    function p() {
      var e,
        t = new (r("WorkerBridgeAdaptor"))(
          o("CurrentWorkerMessagePort").getMessagePort(),
          "MAWMainWebWorker",
        );
      (o("WABridge").makeWABridge(
        new (o("WADynamicRouterSync").DynamicRouterSync)(),
      ),
        n("cr:4446").initWorker({
          config: o("MAWMainWebWorkerConfig").waConfig,
          currentWorker: t,
          initBackend: r("nullthrows")(
            (e = c == null ? void 0 : c.startMAWBackendWithConfig) != null
              ? e
              : n("cr:11659") == null
                ? void 0
                : n("cr:11659").startMAWBackend,
          ),
          initEBDeps: o("MAWWorkerEBDeps").initEBDeps,
          makeLowLevelApi: o("MAWLowLevelApiImpl").makeLowLevelApi,
          setupDatabases: o("MAWSetupAllDatabases").setupAllDatabases,
        }),
        d == null || d.initE2EEIgnitionService(),
        m && o("FalcoLoggerTransports").attach());
    }
    l.default = p;
  },
  98,
);
