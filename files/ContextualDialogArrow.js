__d(
  "ContextualDialogArrow",
  ["cx", "AbstractContextualDialogArrowBehavior", "CSS", "JSXDOM"],
  function (t, n, r, o, a, i, l, s) {
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.__getArrow = function () {
          return r("JSXDOM").i({ className: "_53io" });
        }),
        (n.enable = function () {
          e.prototype.enable.call(this);
          var t = this.__layer.getContentRoot();
          o("CSS").addClass(t, "_5v-0");
        }),
        (n.disable = function () {
          e.prototype.disable.call(this);
          var t = this.__layer.getContentRoot();
          o("CSS").removeClass(t, "_5v-0");
        }),
        t
      );
    })(r("AbstractContextualDialogArrowBehavior"));
    l.default = e;
  },
  98,
);
