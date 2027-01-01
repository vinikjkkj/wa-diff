__d(
  "StreamRetryState",
  ["InsecureRandom"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = 120 * 1e3,
      u = (function () {
        function t() {
          this.$1 = 0;
        }
        var n = t.prototype;
        return (
          (n.resetErrorAndRetryCount = function () {
            this.$1 = 0;
          }),
          (n.onRetry = function () {
            this.$1 += 1;
          }),
          (n.getRetryCount = function () {
            return this.$1;
          }),
          (n.getBackoffDelayMs = function () {
            if (this.$1 <= 1) return 0;
            if (this.$1 === 2) return e * r("InsecureRandom").random();
            var t = e * Math.pow(2, this.$1 - 3),
              n = t * r("InsecureRandom").random(),
              o = t + n;
            return Math.min(o, s);
          }),
          t
        );
      })();
    l.default = u;
  },
  98,
);
