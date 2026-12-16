__d(
  "WAWebVoipAlwaysRunningAudioGating",
  ["WAWebABProps", "WAWebEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return u().isAlwaysRunningEnabled;
    }
    function s() {
      return u().isStallRecoveryEnabled;
    }
    function u() {
      return r("WAWebEnvironment").isWindows
        ? { isAlwaysRunningEnabled: !1, isStallRecoveryEnabled: !1 }
        : {
            isAlwaysRunningEnabled:
              o("WAWebABProps").getABPropConfigValue(
                "web_voip_audio_always_running",
              ) === !0,
            isStallRecoveryEnabled:
              o("WAWebABProps").getABPropConfigValue(
                "web_voip_audio_stall_recovery",
              ) === !0,
          };
    }
    ((l.isAlwaysRunningAudioEnabled = e), (l.isAudioStallRecoveryEnabled = s));
  },
  98,
);
