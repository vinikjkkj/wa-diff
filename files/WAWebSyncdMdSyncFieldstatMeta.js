__d(
  "WAWebSyncdMdSyncFieldstatMeta",
  ["WAWebSyncdMdSession", "WAWebSyncdStorageEstimation"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e() {
        this.$1 = null;
      }
      var t = e.prototype;
      return (
        (t.getStorageEstimation = function () {
          return o("WAWebSyncdStorageEstimation").getStorageEstimation();
        }),
        (t.getMdSessionId = async function () {
          return this.$1 != null
            ? this.$1
            : ((this.$1 = await o("WAWebSyncdMdSession").genCurrentSessionId()),
              this.$1);
        }),
        e
      );
    })();
    function s(e, t) {
      var n = t.mdStorageQuotaBytes,
        r = t.mdStorageQuotaUsedBytes;
      (n !== o("WAWebSyncdStorageEstimation").STORAGE_QUOTA_UNAVAILABLE &&
        (e.mdStorageQuotaBytes = n),
        r !== o("WAWebSyncdStorageEstimation").STORAGE_QUOTA_UNAVAILABLE &&
          (e.mdStorageQuotaUsedBytes = r));
    }
    var u = new e();
    ((l.STORAGE_QUOTA_UNAVAILABLE = o(
      "WAWebSyncdStorageEstimation",
    ).STORAGE_QUOTA_UNAVAILABLE),
      (l.applyStorageEstimationToWamMetric = s),
      (l.MdSyncFieldStatsMeta = u));
  },
  98,
);
