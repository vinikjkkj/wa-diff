__d(
  "WAWebDailyStorageEstimate",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      var n = e.success ? e.value : { quota: 0, usage: 0 },
        r = n.quota,
        o = n.usage;
      return {
        storageAvailSize: r != null && o != null ? t(r - o) : void 0,
        storageTotalSize: r != null ? t(r) : void 0,
        storageUsed: o != null ? t(o) : void 0,
      };
    }
    i.getDailyStorageEstimate = e;
  },
  66,
);
