__d(
  "WAWebHatchInteractionQPLReplies",
  [
    "WAWebBotTypes",
    "WAWebHatchInteractionQPLTurn",
    "WAWebHatchInteractionQPLTurnEnd",
    "WAWebHatchInteractionQPLTurnRegistry",
    "WAWebHatchInteractionQPLUnpairedRenders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = u(e);
      if (t != null) {
        c(t, e);
        var n = o(
          "WAWebHatchInteractionQPLUnpairedRenders",
        ).takeUnpairedHatchInteractionRender(e.replyId);
        n != null
          ? m(t, n)
          : t.hasReceivedLastResponse && d(t, { awaitsRender: e.awaitsRender });
      }
    }
    function s(e) {
      var t = e.isFinalContent,
        n = e.replyId,
        r = o(
          "WAWebHatchInteractionQPLTurn",
        ).getHatchInteractionEventTimestamp(),
        a = { finalContentRenderedAt: t ? r : null, renderedAt: r },
        i = o(
          "WAWebHatchInteractionQPLTurnRegistry",
        ).getHatchInteractionTurnForReply(n);
      if (i == null) {
        o(
          "WAWebHatchInteractionQPLUnpairedRenders",
        ).noteUnpairedHatchInteractionRender(
          babelHelpers.extends({}, a, { replyId: n }),
        );
        return;
      }
      m(i, a);
    }
    function u(e) {
      var t = e.chatId,
        n = e.replyId,
        r = e.stage,
        a = o(
          "WAWebHatchInteractionQPLTurnEnd",
        ).getUnexpiredHatchInteractionTurn(
          o(
            "WAWebHatchInteractionQPLTurnRegistry",
          ).getHatchInteractionTurnForReply(n),
        );
      if (a != null) return a;
      if (
        !o("WAWebHatchInteractionQPLTurn").isFirstHatchResponseStage(r) ||
        o("WAWebHatchInteractionQPLTurnRegistry").hasHatchInteractionReplyEnded(
          n,
        )
      )
        return null;
      var i = o(
        "WAWebHatchInteractionQPLTurnEnd",
      ).getUnexpiredHatchInteractionTurn(
        o(
          "WAWebHatchInteractionQPLTurnRegistry",
        ).getAwaitingHatchInteractionTurn(t),
      );
      return (
        i != null &&
          o(
            "WAWebHatchInteractionQPLTurnRegistry",
          ).pairHatchInteractionTurnReply(i, n),
        i
      );
    }
    function c(e, t) {
      var n = t.arrivalTimestamp,
        r = t.contentType,
        a = t.stage;
      (o("WAWebHatchInteractionQPLTurn").isFirstHatchResponseStage(a) &&
        !e.hasReceivedFirstResponse &&
        ((e.hasReceivedFirstResponse = !0),
        (e.isStreamed = a === o("WAWebBotTypes").BotMsgEditType.FIRST),
        o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
          e,
          "first_response_received",
          { timestamp: n },
        )),
        o("WAWebHatchInteractionQPLTurn").isLastHatchResponseStage(a) &&
          !e.hasReceivedLastResponse &&
          ((e.hasReceivedLastResponse = !0),
          o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
            e,
            "last_response_received",
            { timestamp: n },
          )),
        e.contentTypes.add(r));
    }
    function d(e, t) {
      var n = t.awaitsRender,
        r = e.finalContentRenderedAt;
      r != null
        ? m(e, { finalContentRenderedAt: r, renderedAt: r })
        : n ||
          o("WAWebHatchInteractionQPLTurnEnd").endHatchInteractionTurn(e, {
            action: 2,
          });
    }
    function m(e, t) {
      var n,
        r = t.finalContentRenderedAt,
        a = t.renderedAt;
      (e.hasRenderedFirstResponse ||
        ((e.hasRenderedFirstResponse = !0),
        o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
          e,
          "first_response_rendered",
          { timestamp: a },
        )),
        (n = e.finalContentRenderedAt) != null ||
          (e.finalContentRenderedAt = r));
      var i = e.isStreamed ? e.finalContentRenderedAt : a;
      !e.hasReceivedLastResponse ||
        i == null ||
        (o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
          e,
          "response_rendered",
          { timestamp: i },
        ),
        o("WAWebHatchInteractionQPLTurnEnd").endHatchInteractionTurn(e, {
          action: 2,
        }));
    }
    ((l.recordHatchInteractionTurnReply = e),
      (l.markHatchInteractionTurnRender = s));
  },
  98,
);
