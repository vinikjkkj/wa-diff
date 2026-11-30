__d(
  "LayerHideOnBlur",
  ["LayerHideSources", "requestAnimationFrame"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e) {
        ((this.$2 = null), (this.$3 = null), (this.$1 = e));
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          var e = this;
          ((this.$3 = [
            this.$1.subscribe("show", function () {
              return e.$4();
            }),
            this.$1.subscribe("hide", function () {
              return e.$5();
            }),
          ]),
            this.$1.isShown() && this.$4());
        }),
        (t.disable = function () {
          for (this.$5(); this.$3 && this.$3.length; ) {
            var e;
            (e = this.$3.pop()) == null || e.unsubscribe();
          }
          this.$3 = null;
        }),
        (t.$5 = function () {
          (this.$2 && this.$2.unsubscribe(), (this.$2 = null));
        }),
        (t.$4 = function () {
          var e = this;
          this.$2 = this.$1.subscribe("blur", function () {
            return (
              r("requestAnimationFrame")(function () {
                e.$1.hide(r("LayerHideSources").BLUR);
              }),
              !1
            );
          });
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
