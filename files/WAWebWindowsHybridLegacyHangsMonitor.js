__d(
  "WAWebWindowsHybridLegacyHangsMonitor",
  [
    "WAWebWindowsHybridBridgeDebugFeatures.v2639",
    "WAWebWindowsHybridBridgeFactory",
    "WAWebWindowsHybridBridgeInitiator",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      var e,
        t =
          (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebWindowsHybridLegacyHangsMonitor,
          )) == null
            ? void 0
            : e.getDebugFeatures();
      t instanceof
        o("WAWebWindowsHybridBridgeDebugFeatures.v2639")
          .WindowsHybridBridgeDebugFeatures_v2639 && t.startHangsMonitor();
    }
    l.startLegacyNativeWebHangsMonitor = e;
  },
  98,
);
