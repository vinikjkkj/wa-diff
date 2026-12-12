__d(
  "WAWebBotInteractionQPLClock",
  ["WAWebQplAbsoluteTime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s() {
      return { timestamp: o("WAWebQplAbsoluteTime").getQplAbsoluteTimestamp() };
    }
    function u(t, n) {
      var r = e;
      e = t;
      try {
        n();
      } finally {
        e = r;
      }
    }
    function c() {
      var t;
      return (t = e) == null ? void 0 : t.timestamp;
    }
    ((l.captureBotInteractionEventTime = s),
      (l.runAtBotInteractionEventTime = u),
      (l.getBotInteractionEventTimestamp = c));
  },
  98,
);
