__d(
  "WAWebHatchBrowserControlReleases",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Map(),
      l = (function () {
        function t() {
          ((this.$1 = 0), (this.$2 = []));
        }
        t.forKey = function (r) {
          var n = e.get(r);
          if (n != null) return n;
          var o = new t();
          return (e.set(r, o), o);
        };
        var n = t.prototype;
        return (
          (n.isSettled = function () {
            return this.$1 === 0;
          }),
          (n.begin = function () {
            var e = this;
            this.$1++;
            var t = !1;
            return function () {
              if (!t && ((t = !0), e.$1--, e.$1 === 0)) {
                var n = e.$2;
                ((e.$2 = []),
                  n.forEach(function (e) {
                    return e();
                  }));
              }
            };
          }),
          (n.whenSettled = function (t) {
            if (this.$1 === 0) {
              t();
              return;
            }
            this.$2.push(t);
          }),
          t
        );
      })();
    i.default = l;
  },
  66,
);
