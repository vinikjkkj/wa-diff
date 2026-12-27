__d(
  "AdsULToggleBase",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e(e) {
        ((this.$1 = e), (this.$2 = e.enabled));
      }
      var t = e.prototype;
      return (
        (t.getOptions = function () {
          return this.$1;
        }),
        (t.isEnabled = function () {
          return this.$2;
        }),
        (t.enable = function () {
          this.$2 = !0;
        }),
        (t.disable = function () {
          this.$2 = !1;
        }),
        (t.toggle = function () {
          this.$2 = !this.$2;
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
