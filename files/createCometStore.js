__d(
  "createCometStore",
  [
    "CometRelayConfig.experimental",
    "CometRelayHeapPressureGC",
    "RelayFBGCScheduler",
    "RelayFBOperationLoader",
    "cr:18930",
    "cr:2928",
    "relayFBGetDataID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var a,
        i = new (n("cr:2928").RecordSource)(),
        l = new (n("cr:18930") != null ? n("cr:18930") : n("cr:2928").Store)(
          i,
          {
            gcReleaseBufferSize: r("CometRelayConfig.experimental")
              .gc_release_buffer_size,
            gcScheduler: r("RelayFBGCScheduler"),
            getDataID:
              (a = t == null ? void 0 : t.getDataID) != null
                ? a
                : r("relayFBGetDataID"),
            log: e,
            operationLoader: r("RelayFBOperationLoader"),
            shouldScheduleGCAfterPublish_EXPERIMENTAL: o(
              "CometRelayHeapPressureGC",
            ).createShouldScheduleHeapPressureGC(),
          },
        );
      return l;
    }
    l.default = e;
  },
  98,
);
