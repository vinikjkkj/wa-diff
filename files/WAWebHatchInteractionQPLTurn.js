__d(
  "WAWebHatchInteractionQPLTurn",
  [
    "WAWebBotInteractionQPLClock",
    "WAWebBotInteractionQPLContext",
    "WAWebBotTypes",
    "WAWebEnvironment",
    "WAWebHatchInteractionQPLChatVisibility",
    "WAWebQplFlowWrapper",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 12e4,
      s = 1;
    function u(t) {
      var n = t.isOffline,
        a = t.priorTurnTimedOut,
        i = t.request,
        l = i.id.id,
        u = _(),
        c = o("WAWebQplFlowWrapper").QPL.markerStart(
          r("qpl")._(261894788, "3032"),
          {
            annotations: f({
              isOffline: n,
              mediaType: o(
                "WAWebBotInteractionQPLContext",
              ).getBotInteractionQplRequestMediaType(i),
              priorTurnTimedOut: a,
            }),
            cancelOnUnload: !0,
            instanceKey: s++,
            timestamp: u,
          },
        );
      return (
        c.addPoint("send_pressed", { timestamp: u }),
        {
          chatId: i.id.remote,
          contentTypes: new Set(),
          deadline: u + e,
          failedMessageIds: new Set(),
          finalContentRenderedAt: null,
          followUpCount: 0,
          hasAckedFirstMessage: !1,
          hasLeftSurface: !1,
          hasReceivedFirstResponse: !1,
          hasReceivedLastResponse: !1,
          hasRenderedFirstResponse: !1,
          isStreamed: !1,
          marker: c,
          messageIds: new Set([l]),
          replyId: null,
          requestId: l,
          startTimestamp: u,
          timeoutId: null,
        }
      );
    }
    function c(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.timestamp,
        a = o != null && o >= e.startTimestamp ? o : _();
      a < e.deadline && e.marker.addPoint(t, { timestamp: a });
    }
    function d(e, t) {
      var n = t.action,
        r = t.failureReason,
        o = t.timestamp,
        a = o === void 0 ? _() : o;
      (e.marker.annotate(g(e, r)), e.marker.end(n, { timestamp: a }));
    }
    function m(e) {
      return (
        e === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        e === o("WAWebBotTypes").BotMsgEditType.FULL
      );
    }
    function p(e) {
      return (
        e === o("WAWebBotTypes").BotMsgEditType.LAST ||
        e === o("WAWebBotTypes").BotMsgEditType.FULL
      );
    }
    function _() {
      var e;
      return (e = o(
        "WAWebBotInteractionQPLClock",
      ).getBotInteractionEventTimestamp()) != null
        ? e
        : o("WAWebQplFlowWrapper").QPL.currentTimestamp();
    }
    function f(e) {
      var t = e.isOffline,
        n = e.mediaType,
        o = e.priorTurnTimedOut,
        a = { sent_offline: t };
      return (
        o && (a.prior_turn_timed_out = !0),
        {
          bool: a,
          int: { request_media_type: n },
          string: {
            environment: r("WAWebEnvironment").getEnvironment(),
            pairing: "position",
            subplatform: r("WAWebEnvironment").isWindows ? "hybrid" : "web",
            turn_rules: "interim",
          },
        }
      );
    }
    function g(e, t) {
      var n = e.chatId,
        r = e.contentTypes,
        a = e.followUpCount,
        i = e.isStreamed,
        l = e.replyId,
        s = {
          chat_visible: o(
            "WAWebHatchInteractionQPLChatVisibility",
          ).isHatchInteractionChatVisible(n),
          had_followups: a > 0,
        };
      l != null && (s.is_streamed = i);
      var u = {};
      return (
        r.size > 0 && (u.content_types = Array.from(r).sort().join(",")),
        t != null && (u.failure_reason = t),
        {
          bool: s,
          int: { follow_up_count: a, total_messages: a + 1 },
          string: u,
        }
      );
    }
    ((l.startHatchInteractionTurn = u),
      (l.markHatchInteractionTurnPoint = c),
      (l.endHatchInteractionTurnMarker = d),
      (l.isFirstHatchResponseStage = m),
      (l.isLastHatchResponseStage = p),
      (l.getHatchInteractionEventTimestamp = _));
  },
  98,
);
