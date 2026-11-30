__d(
  "AbstractContextualDialogArrowBehavior",
  ["cx", "CSS", "DOM", "Locale", "Style", "Vector"],
  function (t, n, r, o, a, i, l, s) {
    var e = { bottom: "_53ik", top: "_53il", right: "_53im", left: "_53in" },
      u = { above: "bottom", below: "top", left: "right", right: "left" },
      c = (function () {
        function t(e) {
          this.__layer = this._layer = e;
        }
        var n = t.prototype;
        return (
          (n.enable = function () {
            this.$1 = this._layer.subscribe(
              ["adjust", "reposition"],
              this.$3.bind(this),
            );
          }),
          (n.disable = function () {
            (this.$1.unsubscribe(), (this.$1 = null));
          }),
          (n.$3 = function (t, n) {
            t === "adjust" ? this.$4(n) : this.$5(n);
          }),
          (n.$5 = function (t) {
            var e = t.getAlignment();
            if (e != "center") {
              var n = this._layer.getRoot(),
                a = this._layer.getContext(),
                i = t.isVertical(),
                l = this._layer.getArrowDimensions(),
                s = l.offset,
                u = l.length,
                c = r("Vector").getElementDimensions(a),
                d = i ? c.x : c.y;
              if (!(d >= u + s * 2)) {
                var m = u / 2 + s,
                  p = d / 2,
                  _ = parseInt(m - p, 10);
                if (i) {
                  var f = null;
                  e == "left"
                    ? (f = o("Locale").isRTL() ? "right" : "left")
                    : (f = o("Locale").isRTL() ? "left" : "right");
                  var g = parseInt(r("Style").get(n, f), 10);
                  r("Style").set(n, f, g - _ + "px");
                } else {
                  var h = parseInt(r("Style").get(n, "top"), 10);
                  r("Style").set(n, "top", h - _ + "px");
                }
              }
            }
          }),
          (n.$4 = function (a) {
            var n = this._layer.getContentRoot(),
              i = a.getPosition(),
              l = u[i];
            for (var s in e) o("CSS").conditionClass(n, e[s], l === s);
            if (i != "none") {
              (this.$2 || (this.$2 = this.__getArrow()),
                r("DOM").contains(n, this.$2) ||
                  r("DOM").appendContent(n, this.$2),
                r("Style").set(this.$2, "top", ""),
                r("Style").set(this.$2, "left", ""),
                r("Style").set(this.$2, "right", ""),
                r("Style").set(this.$2, "margin", ""));
              var c = t.getOffsetPercent(a),
                d = t.getOffset(a, c, this._layer),
                m = t.getOffsetSide(a);
              (r("Style").set(this.$2, m, c + "%"),
                r("Style").set(this.$2, "margin-" + m, d + "px"));
            }
          }),
          (t.getOffsetPercent = function (t) {
            var e = t.getAlignment(),
              n = t.getPosition();
            if (n == "above" || n == "below") {
              if (e == "center") return 50;
              if (e == "right") return 100;
            }
            return 0;
          }),
          (t.getOffsetSide = function (t) {
            var e = t.isVertical();
            return e ? (o("Locale").isRTL() ? "right" : "left") : "top";
          }),
          (t.getOffset = function (t, n, r) {
            var e = r.getArrowDimensions(),
              o = e.offset,
              a = e.length,
              i = t.getAlignment(),
              l = i == "center" ? 0 : o;
            return ((l += (a * n) / 100), i != "left" && (l *= -1), l);
          }),
          t
        );
      })();
    l.default = c;
  },
  98,
);
