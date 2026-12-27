__d(
  "AdsULSessionMutator",
  ["AdsULToggleBase"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          (n = e.call(this, t) || this),
          (n.$AdsULSessionMutator$p_1 = t.sessionID),
          (n.$AdsULSessionMutator$p_2 = 0),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getSessionID = function () {
          return this.$AdsULSessionMutator$p_1;
        }),
        (n.getSubSessionCounter = function () {
          return this.$AdsULSessionMutator$p_2;
        }),
        (n.getCombinedSessionID = function () {
          return this.getSessionID() + ":" + this.getSubSessionCounter();
        }),
        (n.nextSubSession = function () {
          return ++this.$AdsULSessionMutator$p_2;
        }),
        (n.mutate = function (t, n, r) {
          return (
            this.isEnabled() && (r.session_id = this.getCombinedSessionID()),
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
