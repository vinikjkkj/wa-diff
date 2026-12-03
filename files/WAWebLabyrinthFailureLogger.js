__d(
  "WAWebLabyrinthFailureLogger",
  ["ErrorNormalizeUtils", "WAWebFBLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return o("WAWebFBLogger")
        .WAWebFBLogger()
        .tags(["labyrinth"])
        .catchingNormalizedError(
          r("ErrorNormalizeUtils").normalizeError(r("getErrorSafe")(e)),
        );
    }
    l.labyrinthFailureLogger = e;
  },
  98,
);
