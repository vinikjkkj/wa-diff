__d(
  "WAWebLidMigrationLogging",
  ["WALogger", "WAWebCurrentUser", "WAWebUserPrefsHistorySync"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[lid-migration] emp=",
            " histSync=",
            "",
          ])),
        o("WAWebCurrentUser").isEmployee(),
        o("WAWebUserPrefsHistorySync").getInitialHistorySyncComplete(),
      );
    }
    l.logLidMetadata = s;
  },
  98,
);
