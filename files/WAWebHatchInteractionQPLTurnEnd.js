__d(
  "WAWebHatchInteractionQPLTurnEnd",
  [
    "WAWebHatchInteractionQPLTurn",
    "WAWebHatchInteractionQPLTurnRegistry",
    "WAWebQplFlowWrapper",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(e) {
      e.timeoutId = self.setTimeout(
        function () {
          return m(e);
        },
        Math.max(
          0,
          e.deadline - o("WAWebQplFlowWrapper").QPL.currentTimestamp(),
        ),
      );
    }
    function u(t) {
      return e.delete(t.toString());
    }
    function c(e) {
      return e == null ||
        e.hasReceivedLastResponse ||
        o("WAWebHatchInteractionQPLTurn").getHatchInteractionEventTimestamp() <
          e.deadline
        ? e
        : (p(e), null);
    }
    function d(e, t) {
      if (_(e, t)) {
        p(e);
        return;
      }
      (e.timeoutId != null && self.clearTimeout(e.timeoutId),
        o("WAWebHatchInteractionQPLTurn").endHatchInteractionTurnMarker(e, t),
        o("WAWebHatchInteractionQPLTurnRegistry").removeHatchInteractionTurn(
          e,
        ));
    }
    function m(e) {
      o("WAWebHatchInteractionQPLTurnRegistry").isOpenHatchInteractionTurn(e) &&
        !e.hasReceivedLastResponse &&
        p(e);
    }
    function p(t) {
      (t.replyId == null && e.add(t.chatId.toString()),
        d(t, { action: 3, failureReason: "timeout", timestamp: t.deadline }));
    }
    function _(e, t) {
      var n = t.action,
        r = t.timestamp;
      return (
        n === 2 &&
        (r != null
          ? r
          : o(
              "WAWebHatchInteractionQPLTurn",
            ).getHatchInteractionEventTimestamp()) >= e.deadline
      );
    }
    ((l.scheduleHatchInteractionTurnTimeout = s),
      (l.takeHatchInteractionPriorTurnTimedOut = u),
      (l.getUnexpiredHatchInteractionTurn = c),
      (l.endHatchInteractionTurn = d));
  },
  98,
);
