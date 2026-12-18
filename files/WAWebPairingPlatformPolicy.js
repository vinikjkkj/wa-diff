__d(
  "WAWebPairingPlatformPolicy",
  ["WAWebWorkMobilePlatforms", "gkx"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return r("gkx")("20495")
        ? o("WAWebWorkMobilePlatforms").isWorkPlatform(e)
        : !r("gkx")("26258") ||
            !o("WAWebWorkMobilePlatforms").isWorkPlatform(e);
    }
    l.isPrimaryPlatformAllowed = e;
  },
  98,
);
