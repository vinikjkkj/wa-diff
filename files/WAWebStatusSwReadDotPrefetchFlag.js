__d(
  "WAWebStatusSwReadDotPrefetchFlag",
  ["WAWebSwObjectStores"],
  function (t, n, r, o, a, i, l) {
    var e = "status_dot_prefetch_enabled";
    function s() {
      return new (r("WAWebSwObjectStores").ObjectStore)("prefs")
        .get(e)
        .then(function (e) {
          return e === !0;
        });
    }
    ((l.DOT_PREFETCH_FLAG_KEY = e), (l.readDotPrefetchFlag = s));
  },
  98,
);
