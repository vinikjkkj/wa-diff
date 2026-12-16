__d(
  "WAWebVoipOutputDeviceListWaitGating",
  ["WAWebEnvironment", "WAWebVoipAlwaysRunningAudioGating"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        r("WAWebEnvironment").isGuest ||
        o("WAWebVoipAlwaysRunningAudioGating").isAlwaysRunningAudioEnabled()
      );
    }
    l.isOutputDeviceListWaitLimited = e;
  },
  98,
);
