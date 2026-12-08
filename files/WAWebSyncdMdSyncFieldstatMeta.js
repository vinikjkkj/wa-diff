__d(
  "WAWebSyncdMdSyncFieldstatMeta",
  ["WAStorageEstimator", "WAWebSyncdMdSession"],
  function (t, n, r, o, a, i, l) {
    var e = -2,
      s = -1,
      u = (function () {
        function t() {
          ((this.$1 = { mdStorageQuotaBytes: -2, mdStorageQuotaUsedBytes: -2 }),
            (this.$2 = null));
        }
        var n = t.prototype;
        return (
          (n.getStorageEstimation = async function () {
            var t, n;
            if (this.$1.mdStorageQuotaBytes !== e)
              return Promise.resolve(this.$1);
            var r = await o("WAStorageEstimator").estimateStorage(),
              a = r.success ? r.value : null;
            return (
              (this.$1 = {
                mdStorageQuotaBytes:
                  (t = a == null ? void 0 : a.quota) != null ? t : s,
                mdStorageQuotaUsedBytes:
                  (n = a == null ? void 0 : a.usage) != null ? n : s,
              }),
              this.$1
            );
          }),
          (n.getMdSessionId = async function () {
            return this.$2 != null
              ? this.$2
              : ((this.$2 = await o(
                  "WAWebSyncdMdSession",
                ).genCurrentSessionId()),
                this.$2);
          }),
          t
        );
      })();
    function c(e, t) {
      var n = t.mdStorageQuotaBytes,
        r = t.mdStorageQuotaUsedBytes;
      (n !== s && (e.mdStorageQuotaBytes = n),
        r !== s && (e.mdStorageQuotaUsedBytes = r));
    }
    var d = new u();
    ((l.STORAGE_QUOTA_UNAVAILABLE = s),
      (l.applyStorageEstimationToWamMetric = c),
      (l.MdSyncFieldStatsMeta = d));
  },
  98,
);
