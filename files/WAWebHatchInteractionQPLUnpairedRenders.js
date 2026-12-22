__d(
  "WAWebHatchInteractionQPLUnpairedRenders",
  ["WAWebHatchInteractionQPLTurnRegistry"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [];
    function s(t) {
      var n = e.find(function (e) {
        var n = e.replyId;
        return n === t.replyId;
      });
      if (n != null) {
        var r;
        (r = n.finalContentRenderedAt) != null ||
          (n.finalContentRenderedAt = t.finalContentRenderedAt);
        return;
      }
      (e.push(t),
        e.length >
          o("WAWebHatchInteractionQPLTurnRegistry")
            .HATCH_INTERACTION_RECENT_REPLY_LIMIT && e.shift());
    }
    function u(t) {
      var n = e.findIndex(function (e) {
        return e.replyId === t;
      });
      return n === -1 ? null : e.splice(n, 1)[0];
    }
    function c() {
      e.length = 0;
    }
    ((l.noteUnpairedHatchInteractionRender = s),
      (l.takeUnpairedHatchInteractionRender = u),
      (l.clearUnpairedHatchInteractionRenders = c));
  },
  98,
);
