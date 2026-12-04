__d(
  "LayerButtons",
  ["csx", "Button", "Event", "LayerHideSources", "Parent", "nullthrows"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function () {
      function e(e) {
        var t = this;
        ((this.$2 = null),
          (this.$3 = function (e) {
            var n = e.getTarget(),
              a = o("Parent").byClass(n, "layerHide");
            if (a) {
              t.$1.hide(r("LayerHideSources").LAYER_HIDE_BUTTON);
              return;
            }
            var i = o("Parent").byClass(n, "layerConfirm");
            if (i) {
              if ((t.$4(i) && !r("Button").isEnabled(i)) || t.$5(i)) return;
              t.$1.inform("confirm", i) === !1 && e.prevent();
              return;
            }
            var l = o("Parent").byClass(n, "layerCancel");
            if (l) {
              if ((t.$4(l) && !r("Button").isEnabled(l)) || t.$5(l)) return;
              (t.$1.inform("cancel", l) !== !1 &&
                t.$1.hide(r("LayerHideSources").LAYER_CANCEL_BUTTON),
                e.prevent());
              return;
            }
            var s = o("Parent").byClass(n, "layerButton");
            if (s) {
              if ((t.$4(s) && !r("Button").isEnabled(s)) || t.$5(s)) return;
              t.$1.inform("button", s) === !1 && e.prevent();
            }
          }),
          (this.$1 = e));
      }
      var t = e.prototype;
      return (
        (t.enable = function () {
          this.$2 = r("Event").listen(this.$1.getRoot(), "click", this.$3);
        }),
        (t.disable = function () {
          (r("nullthrows")(this.$2).remove(), (this.$2 = null));
        }),
        (t.$5 = function (t) {
          var e = o("Parent").byClass(t, "uiLayer"),
            n = this.$1.getRoot();
          return !!(e && n !== e);
        }),
        (t.$4 = function (t) {
          return !!(
            o("Parent").byClass(t, "uiButton") ||
            o("Parent").bySelector(t, "._42ft")
          );
        }),
        e
      );
    })();
    l.default = e;
  },
  98,
);
