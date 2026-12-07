__d(
  "WAWebVoipWebCodecsEncoderWatchdog",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 30,
      l = 2,
      s = 3,
      u = 3e3,
      c = 1e3,
      d = (function () {
        function t() {
          ((this.$1 = 0), (this.$2 = null), (this.$3 = null));
        }
        var n = t.prototype;
        return (
          (n.recordFrameSubmitted = function (n, r) {
            var t;
            this.$1++;
            var o = this.$2;
            o == null && ((o = r), (this.$2 = o));
            var a = Math.max(e, Math.ceil(Math.max(n, 1) * l)),
              i = r - o,
              d = this.$1 >= a && i >= l * 1e3,
              m = this.$1 >= s && i >= u;
            if (!d && !m) return ((this.$3 = null), null);
            var p = (t = this.$3) != null ? t : r;
            return ((this.$3 = p), r - p >= c ? this.$1 : null);
          }),
          (n.recordOutput = function () {
            this.reset();
          }),
          (n.reset = function () {
            ((this.$1 = 0), (this.$2 = null), (this.$3 = null));
          }),
          t
        );
      })();
    i.WAWebVoipWebCodecsEncoderWatchdog = d;
  },
  66,
);
