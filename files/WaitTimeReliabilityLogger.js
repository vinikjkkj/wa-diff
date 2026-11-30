__d(
  "WaitTimeReliabilityLogger",
  [
    "AdsInterfacesSessionConfig",
    "WaitTimeReliabilityTypedLogger",
    "WebStorage",
    "performanceAbsoluteNow",
    "requireWeak",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = null;
    r("requireWeak")("AdsAccountStore", function (e) {
      u = e;
    });
    function c() {
      return !!(e || (e = r("WebStorage"))).getLocalStorage();
    }
    function d(e, t, n, o) {
      new (r("WaitTimeReliabilityTypedLogger"))()
        .setEventName(e)
        .setTraceID(t)
        .setSessionID(r("AdsInterfacesSessionConfig").sessionID)
        .setAdAccountID(u && u.getSelectedAccountID())
        .setClientTime((s || (s = r("performanceAbsoluteNow")))())
        .setIsLocalStorageAvailable(c())
        .setIsUsingBanzaiStream(!1)
        .setPointCount(n)
        .setLoadingMarkerCount(o)
        .log();
    }
    l.log = d;
  },
  98,
);
