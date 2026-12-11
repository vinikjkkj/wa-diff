__d(
  "WAWebNoiseInfoMainThread",
  ["WAWebLoginTimings", "WAWebUserPrefsInfoStore", "WAWebUserPrefsScreenLock"],
  function (t, n, r, o, a, i, l) {
    var e = {
      getNoiseInfo: function () {
        return o("WAWebUserPrefsInfoStore").waNoiseInfo.get();
      },
      getNoiseInfoForLogin: async function () {
        var e = o("WAWebLoginTimings").crossRealmNow(),
          t = o("WAWebUserPrefsScreenLock").getScreenLockEnabled(),
          n = t ? null : await o("WAWebUserPrefsInfoStore").waNoiseInfo.get();
        return {
          noise: n,
          screenLockEnabled: t,
          timing: {
            mainReceivedAt: e,
            mainDoneAt: o("WAWebLoginTimings").crossRealmNow(),
          },
        };
      },
      setCertificateChain: function (t) {
        return o("WAWebUserPrefsInfoStore").waNoiseInfo.setCertificateChain(t);
      },
    };
    l.noiseInfoMainThread = e;
  },
  98,
);
