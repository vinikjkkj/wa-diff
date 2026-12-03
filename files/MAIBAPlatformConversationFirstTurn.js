__d(
  "MAIBAPlatformConversationFirstTurn",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set();
    function l(e, t, n) {
      return e == null || e === "" || (t && !n);
    }
    function s(t) {
      e.add(t);
    }
    function u(t) {
      return e.has(t);
    }
    ((i.isMAIBAPlatformNewConversationTurn = l),
      (i.recordMAIBAPlatformConversationTurnSent = s),
      (i.wasMAIBAPlatformConversationTurnSent = u));
  },
  66,
);
