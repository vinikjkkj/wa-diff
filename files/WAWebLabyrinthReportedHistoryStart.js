__d(
  "WAWebLabyrinthReportedHistoryStart",
  [
    "WAWebLabyrinthFailureLogger",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserPrefsKeys",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
          .LABYRINTH_REPORTED_HISTORY_START_SEC,
      );
      return typeof e == "number" && e > 0 ? e : null;
    }
    function s(e) {
      return o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.set(
        o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
          .LABYRINTH_REPORTED_HISTORY_START_SEC,
        Math.floor(e),
      );
    }
    async function u(e) {
      try {
        e == null
          ? await o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.remove(
              o("WAWebUserPrefsKeys").BACKEND_ONLY_KEYS
                .LABYRINTH_REPORTED_HISTORY_START_SEC,
            )
          : await s(e);
      } catch (e) {
        o("WAWebLabyrinthFailureLogger")
          .labyrinthFailureLogger(e)
          .mustfix(
            "[labyrinth-companion-onboarding] storing the reported history start failed",
          );
      }
    }
    ((l.getLabyrinthReportedHistoryStartSec = e),
      (l.saveLabyrinthReportedHistoryStart = s),
      (l.keepLabyrinthReportedHistoryStartFromPairing = u));
  },
  98,
);
