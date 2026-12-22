__d(
  "WAWebHatchVisiblePageRun",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e(e, t) {
        var n = this;
        ((this.$3 = !1),
          (this.$4 = !1),
          (this.$5 = function () {
            l() ? ((n.$4 = !0), n.$2()) : n.$4 && ((n.$4 = !1), n.$1());
          }),
          (this.$1 = e),
          (this.$2 = t));
      }
      var t = e.prototype;
      return (
        (t.start = function () {
          var e;
          this.$3 ||
            ((this.$3 = !0),
            (e = globalThis.document) == null ||
              e.addEventListener("visibilitychange", this.$5),
            l() ? (this.$4 = !0) : this.$1());
        }),
        (t.stop = function () {
          var e;
          ((this.$3 = !1),
            (this.$4 = !1),
            (e = globalThis.document) == null ||
              e.removeEventListener("visibilitychange", this.$5),
            this.$2());
        }),
        e
      );
    })();
    function l() {
      var e;
      return (
        ((e = globalThis.document) == null ? void 0 : e.visibilityState) ===
        "hidden"
      );
    }
    i.default = e;
  },
  66,
);
