__d(
  "WAWebConsoleLogLevelSharing",
  ["WAWebABProps", "WAWebCmd", "WAWebConsoleLogLevelChannel"],
  function (t, n, r, o, a, i, l) {
    function e() {}
    function s() {
      o("WAWebConsoleLogLevelChannel").publishConsoleLogLevel(
        o("WAWebABProps").getABPropConfigValue("wa_web_console_log_level"),
      );
    }
    l.initConsoleLogLevelSharing = e;
  },
  98,
);
