__d(
  "WAWebBotInteractionQPLClock",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = null;
    function l() {
      return {
        timestamp: self.performance.timeOrigin + self.performance.now(),
      };
    }
    function s(t, n) {
      var r = e;
      e = t;
      try {
        n();
      } finally {
        e = r;
      }
    }
    function u() {
      var t;
      return (t = e) == null ? void 0 : t.timestamp;
    }
    ((i.captureBotInteractionEventTime = l),
      (i.runAtBotInteractionEventTime = s),
      (i.getBotInteractionEventTimestamp = u));
  },
  66,
);
