__d(
  "ContextualDialogKeepInViewport",
  ["AbstractContextualDialogKeepInViewportBehavior", "Style"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__adjustForScroll = function (t, n) {
          var e = t.getContent();
          r("Style").set(e, "top", -n + "px");
        }),
        t
      );
    })(r("AbstractContextualDialogKeepInViewportBehavior"));
    l.default = e;
  },
  98,
);
