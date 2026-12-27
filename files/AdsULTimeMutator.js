__d(
  "AdsULTimeMutator",
  ["AdsULToggleBase", "adsULUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          (n = e.call(this, t) || this),
          (n.$AdsULTimeMutator$p_1 = t.startTime),
          n
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getStartTime = function () {
          return this.$AdsULTimeMutator$p_1;
        }),
        (n.mutate = function (t, n, r) {
          if (!this.isEnabled()) return r;
          var e = this.getStartTime();
          return (
            (r.actual_event_time = Date.now()),
            (r.time_since_load = o("adsULUtils").timeSinceLoad(e)),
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
