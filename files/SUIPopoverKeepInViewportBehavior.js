__d(
  "SUIPopoverKeepInViewportBehavior",
  ["csx", "AbstractContextualDialogKeepInViewportBehavior", "DOM", "Style"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__adjustForScroll = function (t, n) {
          var e = t.getContentRoot(),
            o = t.getContent();
          (r("Style").set(o, "top", -n + "px"),
            this._arrow || (this._arrow = r("DOM").find(e, "._4ii9")),
            r("Style").set(this._arrow, "top", n + "px"));
        }),
        t
      );
    })(r("AbstractContextualDialogKeepInViewportBehavior"));
    l.default = e;
  },
  98,
);
