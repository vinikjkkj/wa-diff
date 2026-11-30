__d(
  "ContextualDialogFitInViewport_PUSHSAFE",
  ["Style", "Vector"],
  function (t, n, r, o, a, i, l) {
    var e = 50,
      s = 10,
      u = (function () {
        function t(e) {
          ((this.$1 = e), (this.$2 = null), (this.$3 = null));
        }
        var n = t.prototype;
        return (
          (n.enable = function () {
            var e = this,
              t = this.$1.getArrowDimensions();
            this._arrowOffset = t.offset;
            var n = t.length;
            ((this._arrowBuffer = this._arrowOffset + n),
              (this._subscription = this.$1.subscribe(
                ["reposition"],
                function (t, n) {
                  !e.$1.isFixed() || n.isVertical() || e.$4();
                },
              )));
          }),
          (n.disable = function () {
            (this._subscription.unsubscribe(), (this._subscription = null));
          }),
          (n.$5 = function () {
            return r("Vector").getElementDimensions(this.$1._contentWrapper).y;
          }),
          (n.$6 = function () {
            return r("Vector").getElementPosition(
              this.$1.getContext(),
              "viewport",
            ).y;
          }),
          (n.$4 = function () {
            var t = this.$6(),
              n = this.$5();
            if (!(t === this.$3 && n === this.$2)) {
              ((this.$3 = t), (this.$2 = n));
              var o = r("Vector").getViewportDimensions().y,
                a = Math.min(
                  Math.max(0, t + n + s - o),
                  Math.max(0, t - e),
                  n - this._arrowOffset - this._arrowBuffer,
                );
              r("Style").set(this.$1.getContent(), "top", -a + "px");
            }
          }),
          t
        );
      })();
    l.default = u;
  },
  98,
);
