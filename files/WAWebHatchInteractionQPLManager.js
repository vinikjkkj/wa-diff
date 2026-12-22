__d(
  "WAWebHatchInteractionQPLManager",
  [
    "WAWebHatchInteractionQPLReplies",
    "WAWebHatchInteractionQPLTurn",
    "WAWebHatchInteractionQPLTurnEnd",
    "WAWebHatchInteractionQPLTurnRegistry",
    "WAWebHatchInteractionQPLUnpairedRenders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "follow_up_sent_";
    function s(e) {
      var t = e.isOffline,
        n = e.request,
        r = n.id.id,
        a = o(
          "WAWebHatchInteractionQPLTurnEnd",
        ).getUnexpiredHatchInteractionTurn(
          o(
            "WAWebHatchInteractionQPLTurnRegistry",
          ).getHatchInteractionTurnForSentMessage(r),
        );
      if (a != null) {
        a.failedMessageIds.delete(r);
        return;
      }
      var i = n.id.remote,
        l = o(
          "WAWebHatchInteractionQPLTurnEnd",
        ).getUnexpiredHatchInteractionTurn(
          o(
            "WAWebHatchInteractionQPLTurnRegistry",
          ).getAwaitingHatchInteractionTurn(i),
        );
      if (l != null) {
        f(l, r);
        return;
      }
      var s = o("WAWebHatchInteractionQPLTurn").startHatchInteractionTurn({
        isOffline: t,
        priorTurnTimedOut: o(
          "WAWebHatchInteractionQPLTurnEnd",
        ).takeHatchInteractionPriorTurnTimedOut(i),
        request: n,
      });
      (o("WAWebHatchInteractionQPLTurnEnd").scheduleHatchInteractionTurnTimeout(
        s,
      ),
        o("WAWebHatchInteractionQPLTurnRegistry").addHatchInteractionTurn(s));
    }
    function u(e) {
      var t = o(
        "WAWebHatchInteractionQPLTurnEnd",
      ).getUnexpiredHatchInteractionTurn(
        o(
          "WAWebHatchInteractionQPLTurnRegistry",
        ).getHatchInteractionTurnForSentMessage(e),
      );
      t != null &&
        (t.failedMessageIds.delete(e),
        e === t.requestId &&
          !t.hasAckedFirstMessage &&
          ((t.hasAckedFirstMessage = !0),
          o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
            t,
            "first_message_acked",
          )));
    }
    function c(e) {
      var t = o(
        "WAWebHatchInteractionQPLTurnEnd",
      ).getUnexpiredHatchInteractionTurn(
        o(
          "WAWebHatchInteractionQPLTurnRegistry",
        ).getHatchInteractionTurnForSentMessage(e),
      );
      t == null ||
        t.replyId != null ||
        (t.failedMessageIds.add(e),
        t.failedMessageIds.size === t.messageIds.size &&
          o("WAWebHatchInteractionQPLTurnEnd").endHatchInteractionTurn(t, {
            action: 3,
            failureReason: "send_failed",
          }));
    }
    function d(e) {
      o("WAWebHatchInteractionQPLReplies").recordHatchInteractionTurnReply(e);
    }
    function m(e) {
      o("WAWebHatchInteractionQPLReplies").markHatchInteractionTurnRender(e);
    }
    function p(e) {
      o("WAWebHatchInteractionQPLTurnRegistry")
        .getOpenHatchInteractionTurns()
        .filter(function (t) {
          return t.chatId.equals(e);
        })
        .forEach(function (e) {
          (e.hasLeftSurface ||
            ((e.hasLeftSurface = !0),
            o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
              e,
              "left_surface",
            )),
            e.hasReceivedLastResponse &&
              o("WAWebHatchInteractionQPLTurnEnd").endHatchInteractionTurn(e, {
                action: 2,
              }));
        });
    }
    function _() {
      (o("WAWebHatchInteractionQPLTurnRegistry")
        .getOpenHatchInteractionTurns()
        .forEach(function (e) {
          var t = o(
            "WAWebHatchInteractionQPLTurnEnd",
          ).getUnexpiredHatchInteractionTurn(e);
          t != null &&
            o("WAWebHatchInteractionQPLTurnEnd").endHatchInteractionTurn(t, {
              action: 630,
            });
        }),
        o(
          "WAWebHatchInteractionQPLUnpairedRenders",
        ).clearUnpairedHatchInteractionRenders());
    }
    function f(t, n) {
      ((t.followUpCount += 1),
        o(
          "WAWebHatchInteractionQPLTurnRegistry",
        ).addHatchInteractionTurnMessage(t, n),
        o("WAWebHatchInteractionQPLTurn").markHatchInteractionTurnPoint(
          t,
          "" + e + t.followUpCount,
        ));
    }
    ((l.markHatchInteractionSend = s),
      (l.markHatchInteractionSendAck = u),
      (l.failHatchInteractionSend = c),
      (l.recordHatchInteractionReply = d),
      (l.markHatchInteractionRender = m),
      (l.markHatchInteractionChatHidden = p),
      (l.cancelHatchInteractionsForHiddenPage = _));
  },
  98,
);
