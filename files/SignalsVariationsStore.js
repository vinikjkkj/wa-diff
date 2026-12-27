__d(
  "SignalsVariationsStore",
  ["FluxReduceStore"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getInitialState = function () {
          return "recommended";
        }),
        (n.reduce = function (t, n) {
          return n.type === "select-name" ? n.selectedName : t;
        }),
        (n.getSelectedName = function () {
          return this.getState();
        }),
        t
      );
    })(r("FluxReduceStore"));
    ((e.__moduleID = i.id), (l.default = e));
  },
  98,
);
