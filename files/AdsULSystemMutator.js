__d(
  "AdsULSystemMutator",
  ["AdsULToggleBase", "isTruthy"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.mutate = function (t, n, o) {
          return (
            this.isEnabled() &&
              ((o.event_name = n), r("isTruthy")(t) && (o.event_category = t)),
            o
          );
        }),
        t
      );
    })(r("AdsULToggleBase"));
    l.default = e;
  },
  98,
);
