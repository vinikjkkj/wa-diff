__d(
  "Tween",
  ["cancelAnimationFrame", "emptyFunction", "requestAnimationFrame"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        return Math.min(t);
      },
      s = (function () {
        function t() {
          ((this.$1 = null),
            (this.$2 = null),
            (this.$3 = 0),
            (this.$4 = Date.now()),
            (this.$5 = 0),
            (this.$6 = r("emptyFunction")),
            (this.$7 = e));
        }
        var n = t.prototype;
        return (
          (n.start = function (n, o, a) {
            var t = this;
            ((this.$6 = n),
              (this.$5 = o),
              (this.$7 = a || e),
              (this.$3 = 0),
              (this.$4 = Date.now()));
            var i = function () {
              if (t.$2 === null || t.$2 === 0) {
                ((t.$4 = Date.now() - t.$3),
                  (t.$1 = r("requestAnimationFrame")(i)));
                return;
              }
              ((t.$3 = Date.now() - t.$4),
                t.$3 < t.$5 &&
                  ((t.$1 = r("requestAnimationFrame")(i)),
                  t.$6(t.$7(t.$3 / t.$5), !1)));
            };
            ((this.$1 = r("requestAnimationFrame")(i)),
              (this.$2 = setTimeout(function () {
                t.$6(t.$7(1), !0);
              }, this.$5)));
          }),
          (n.stop = function () {
            var e;
            (r("cancelAnimationFrame")(this.$1),
              clearTimeout((e = this.$2) != null ? e : void 0),
              (this.$1 = null),
              (this.$2 = null));
          }),
          (n.pause = function () {
            this.$2 !== null &&
              this.$2 !== 0 &&
              (clearTimeout(this.$2), (this.$2 = null));
          }),
          (n.resume = function () {
            var e = this;
            (this.$2 === null || this.$2 === 0) &&
              (this.$2 = setTimeout(function () {
                e.$6(e.$7(1), !0);
              }, this.$5 - this.$3));
          }),
          (t.scale = function (t, n, r) {
            return (n - t) * r + t;
          }),
          t
        );
      })();
    l.default = s;
  },
  98,
);
