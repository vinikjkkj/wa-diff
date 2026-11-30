__d(
  "AdsMessengingPostsUpgradeCTAInDuplicationDataManager",
  [
    "AsyncTypedRequest",
    "Promise",
    "XAdsManagerMessageAdsPostsUpgradeCTAInDuplicationControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 120,
      u = (function () {
        function t() {}
        var o = t.prototype;
        return (
          (o.getPostsUpgraded = function (r) {
            for (var t = [], o = 0; o < r.length; o += s)
              t.push(this.$1(r.slice(o, o + s)));
            return (e || (e = n("Promise"))).all(t).then(function (e) {
              var t = {};
              return (
                e.forEach(function (e) {
                  t = babelHelpers.extends({}, t, e);
                }),
                t
              );
            });
          }),
          (o.$1 = function (t) {
            var e = r(
              "XAdsManagerMessageAdsPostsUpgradeCTAInDuplicationControllerRouteBuilder",
            ).buildURL({});
            return new (r("AsyncTypedRequest"))()
              .setURI(e)
              .setMethod("POST")
              .setReadOnly(!0)
              .setData({ post_ids: Array.from(t) })
              .promisePayload();
          }),
          t
        );
      })(),
      c = new u();
    l.default = c;
  },
  98,
);
