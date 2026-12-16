__d(
  "WAWebVoipVideoEffectsOverloadDetector",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 66,
      l = 5e3,
      s = 2e3,
      u = 0.1,
      c = 2,
      d = 10,
      m = 3,
      p = 0.15,
      _ = 2,
      f = (function () {
        function t() {
          ((this.$1 = e),
            (this.$2 = null),
            (this.$3 = null),
            (this.$4 = null),
            (this.$5 = null),
            (this.$6 = 0),
            (this.$7 = -1 / 0),
            (this.$8 = 1 / 0));
        }
        var n = t.prototype;
        return (
          (n.record = function (t, n) {
            var e;
            n - this.$7 > s && this.$9();
            var r = n - this.$7;
            this.$7 = n;
            var o = this.$2,
              a = this.$1;
            if (o == null)
              return ((this.$2 = Math.min(t, a)), (this.$3 = this.$2), !1);
            var i = g(o, this.$10(t));
            this.$2 = i;
            var u = this.$11(t, r);
            if (i <= a || !u) return ((this.$5 = null), (this.$6 = 0), !1);
            if (this.$12(r))
              return (this.$6++, this.$6 >= _ && (this.$5 = null), !1);
            this.$6 = 0;
            var c = (e = this.$5) != null ? e : n;
            return ((this.$5 = c), n - c >= l);
          }),
          (n.reset = function (n) {
            (n === void 0 && (n = e), (this.$1 = n), this.$9());
          }),
          (n.$11 = function (t, n) {
            var e = g(this.$3, t);
            this.$3 = e;
            var r = g(this.$4, n);
            return ((this.$4 = r), e >= p * r);
          }),
          (n.$12 = function (t) {
            var e;
            return ((e = this.$3) != null ? e : 0) < p * t;
          }),
          (n.$9 = function () {
            ((this.$2 = null),
              (this.$3 = null),
              (this.$4 = null),
              (this.$5 = null),
              (this.$6 = 0),
              (this.$7 = -1 / 0),
              (this.$8 = 1 / 0));
          }),
          (n.$10 = function (t) {
            var e = this.$1,
              n = t > c * e,
              r = n && this.$8 >= d;
            return (
              (this.$8 = n ? 0 : this.$8 + 1),
              r ? e : Math.min(t, m * e)
            );
          }),
          t
        );
      })();
    function g(e, t) {
      return e == null ? t : e + u * (t - e);
    }
    ((i.OVERLOAD_PROCESS_MS = e),
      (i.WAWebVoipVideoEffectsOverloadDetector = f));
  },
  66,
);
