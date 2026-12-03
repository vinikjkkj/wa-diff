__d(
  "WAWebInitializeRetryPromise",
  ["WARetryPromiseConfig", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      o("WARetryPromiseConfig").setAbortListenerCleanupGate(function () {
        return o("WAWebABProps").getABPropConfigValue("web_memlab_fixes_5");
      });
    }
    l.initializeRetryPromise = e;
  },
  98,
);
