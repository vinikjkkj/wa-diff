__d(
  "WAWebAeaAdvCacheGrowth",
  ["WAWebAeaOfflineResumeTiming", "WAWebODS"],
  function (t, n, r, o, a, i, l) {
    var e = [
        [
          1,
          function () {
            return r("WAWebODS").incr("web.aea.adv_cache.loaded_ge1");
          },
        ],
        [
          10,
          function () {
            return r("WAWebODS").incr("web.aea.adv_cache.loaded_ge10");
          },
        ],
        [
          100,
          function () {
            return r("WAWebODS").incr("web.aea.adv_cache.loaded_ge100");
          },
        ],
        [
          1e3,
          function () {
            return r("WAWebODS").incr("web.aea.adv_cache.loaded_ge1000");
          },
        ],
        [
          5e3,
          function () {
            return r("WAWebODS").incr("web.aea.adv_cache.loaded_ge5000");
          },
        ],
      ],
      s = null;
    function u() {
      if (o("WAWebAeaOfflineResumeTiming").isPageLoadTimed)
        return { loaded: 0, missing: 0 };
    }
    function c(t) {
      if (t != null) {
        var n = t.loaded,
          o = t.missing,
          a = s,
          i = a != null ? a : 0,
          l = i + n;
        s = l;
        try {
          if (
            (a == null && r("WAWebODS").incr("web.aea.adv_cache.observers"),
            o > 0 && r("WAWebODS").incr("web.aea.adv_cache.missing", o),
            n > 0)
          ) {
            r("WAWebODS").incr("web.aea.adv_cache.loaded", n);
            for (var u of e) {
              var c = u[0],
                d = u[1];
              i < c && c <= l && d();
            }
          }
        } catch (e) {}
      }
    }
    ((l.startAeaAdvCacheGrowth = u), (l.countAeaAdvCacheGrowth = c));
  },
  98,
);
