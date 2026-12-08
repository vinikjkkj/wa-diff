__d(
  "WAWebBackgroundStartNoWait",
  ["WAWebEnvironment"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("WAWebEnvironment").isWindows;
    }
    l.shouldSkipBackgroundStartWait = e;
  },
  98,
);
