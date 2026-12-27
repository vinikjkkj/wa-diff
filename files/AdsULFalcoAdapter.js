__d(
  "AdsULFalcoAdapter",
  ["AdsUlEventFalcoEvent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
      function e(e) {
        this.$1 = e;
      }
      var t = e.prototype;
      return (
        (t.write = function (t, n) {
          var e = this,
            o = function () {
              return { short_name: e.$1, post: t };
            };
          return (
            t.vital == !0
              ? r("AdsUlEventFalcoEvent").logImmediately(o)
              : r("AdsUlEventFalcoEvent").log(o),
            !0
          );
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
