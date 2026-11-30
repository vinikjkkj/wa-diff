__d(
  "AbstractContextualDialogKeepInViewportBehavior",
  ["ContextualLayerDimensions", "Event", "Vector", "throttle"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
      function e(e) {
        ((this._layer = e),
          (this._listeners = []),
          (this._subscription = null),
          (this._minimumTop = null));
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          var e = this,
            t = this._layer.getArrowDimensions();
          this._arrowOffset = t.offset;
          var n = t.length;
          ((this._arrowBuffer = this._arrowOffset + n),
            (this._subscription = this._layer.subscribe(
              ["show", "hide", "reposition"],
              function (t, n) {
                e._layer.isFixed() ||
                  (t == "reposition"
                    ? (e.$1(n), e.$2())
                    : t == "show"
                      ? (e.$3(), e.$2())
                      : e.$4());
              },
            )),
            this._layer.isShown() && this.$3());
        }),
        (t.disable = function () {
          (this._layer.isShown() && this.$4(),
            this._subscription.unsubscribe(),
            (this._subscription = null));
        }),
        (t.$3 = function () {
          var e = r("throttle")(this.$2.bind(this)),
            t = this._layer.getContextScrollParent() || window;
          this._listeners = [
            r("Event").listen(t, "scroll", e),
            r("Event").listen(window, "resize", e),
          ];
        }),
        (t.$4 = function () {
          for (; this._listeners.length; ) {
            var e;
            (e = this._listeners.pop()) == null || e.remove();
          }
          this._listeners = [];
        }),
        (t.$5 = function () {
          return this._layer._contentWrapper
            ? r("Vector").getElementDimensions(this._layer._contentWrapper).y
            : 0;
        }),
        (t.$6 = function () {
          return r("Vector").getElementPosition(this._layer.getContext()).y;
        }),
        (t.$1 = function (t) {
          t.isVertical() ||
            (this._minimumTop =
              this.$6() - (this.$5() - this._arrowBuffer) + t.getOffsetY());
        }),
        (t.$2 = function () {
          var e = this._layer.getOrientation(),
            t = this._layer.getContent();
          if (!(e.isVertical() || !t)) {
            var n = o("ContextualLayerDimensions").getViewportRect(this._layer),
              r = n.b - this._minimumTop;
            if (!(r < 0)) {
              var a = this.$5(),
                i = a - (this._arrowBuffer + this._arrowOffset),
                l = Math.max(0, Math.min(i, i - (r - a)));
              this.__adjustForScroll(this._layer, l);
            }
          }
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
