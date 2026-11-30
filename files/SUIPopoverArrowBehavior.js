__d(
  "SUIPopoverArrowBehavior",
  ["csx", "AbstractContextualDialogArrowBehavior", "DOM"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__getArrow = function () {
          var e = this.__layer.getContentRoot();
          return r("DOM").find(e, "._4ii9");
        }),
        t
      );
    })(r("AbstractContextualDialogArrowBehavior"));
    l.default = e;
  },
  98,
);
