__d(
  "WAWebSyncdStorageEstimation",
  ["WAStorageEstimator"],
  function (t, n, r, o, a, i, l) {
    var e = -2,
      s = -1,
      u = { mdStorageQuotaBytes: e, mdStorageQuotaUsedBytes: e };
    async function c() {
      var t, n;
      if (u.mdStorageQuotaBytes !== e) return u;
      var r = await o("WAStorageEstimator").estimateStorage(),
        a = r.success ? r.value : null;
      return (
        (u = {
          mdStorageQuotaBytes:
            (t = a == null ? void 0 : a.quota) != null ? t : s,
          mdStorageQuotaUsedBytes:
            (n = a == null ? void 0 : a.usage) != null ? n : s,
        }),
        u
      );
    }
    ((l.STORAGE_QUOTA_UNAVAILABLE = s), (l.getStorageEstimation = c));
  },
  98,
);
