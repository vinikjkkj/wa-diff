__d(
  "WAWebNoiseInfoMainThread",
  ["WAWebUserPrefsInfoStore", "WAWebUserPrefsScreenLock"],
  function (t, n, r, o, a, i, l) {
    var e = {
      getNoiseInfo: function () {
        return o("WAWebUserPrefsInfoStore").waNoiseInfo.get();
      },
      getNoiseInfoForLogin: async function () {
        return o("WAWebUserPrefsScreenLock").getScreenLockEnabled()
          ? { noise: null, screenLockEnabled: !0 }
          : {
              noise: await o("WAWebUserPrefsInfoStore").waNoiseInfo.get(),
              screenLockEnabled: !1,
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
