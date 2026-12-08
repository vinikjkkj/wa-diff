__d(
  "WAWebStoreQuotaManager",
  ["WAStorageEstimator", "WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    var e = 1073741824,
      s = new Map([
        [
          "lru-media-store",
          {
            getQuota: function (n) {
              return n <=
                o("WAWebABProps").getABPropConfigValue(
                  "web_browser_quota_threshold",
                ) *
                  e
                ? Math.min(
                    n * 0.2,
                    o("WAWebABProps").getABPropConfigValue(
                      "web_browser_min_storage_quota",
                    ) * e,
                  )
                : 0.2 * n;
            },
          },
        ],
      ]);
    function u(e, t) {
      return e == null || t == null ? 0 : Math.floor(e.getQuota(t));
    }
    var c = (function () {
        function e(e) {
          this.$1 = e;
        }
        var t = e.prototype;
        return (
          (t.getQuotaForStore = async function (t) {
            var e = await o("WAStorageEstimator").estimateStorage();
            return e.success ? u(this.$1.get(t), e.value.quota) : 0;
          }),
          e
        );
      })(),
      d = new c(s);
    l.storeQuotaManager = d;
  },
  98,
);
