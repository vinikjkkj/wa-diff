__d(
  "AdsULWebSessionMutator",
  ["AdsULToggleBase", "WebSession"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getSessionID = function () {
          return o("WebSession").getId();
        }),
        (n.mutate = function (t, n, r) {
          return (
            this.isEnabled() && (r.websession_id = this.getSessionID()),
            r
          );
        }),
        t
      );
    })(r("AdsULToggleBase"));
    l.default = e;
  },
  98,
);
