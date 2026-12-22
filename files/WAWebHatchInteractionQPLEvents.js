__d(
  "WAWebHatchInteractionQPLEvents",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotInteractionQPLClock",
    "WAWebBotUtils",
    "WAWebHatchInteractionQPLChatVisibility",
    "WAWebHatchInteractionQPLGating",
    "WAWebNetworkStatus",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null;
    function u(e) {
      h(e.id.remote, {
        isOffline: !r("WAWebNetworkStatus").online,
        kind: "send",
        request: e,
        type: e.type,
      });
    }
    function c(e, t) {
      var n = t.isAccepted;
      h(e.id.remote, { isAccepted: n, kind: "send_ack", messageId: e.id.id });
    }
    function d(e) {
      h(e.id.remote, { kind: "send_failure", messageId: e.id.id });
    }
    function m(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.botEditType,
        a = n.clientReceivedTsMillis;
      h(e.id.remote, {
        botEditType: r === void 0 ? e.botEditType : r,
        clientReceivedTsMillis: a,
        isChatVisible: o(
          "WAWebHatchInteractionQPLChatVisibility",
        ).isHatchInteractionChatVisible(e.id.remote),
        kind: "reply",
        reply: e,
        type: e.type,
      });
    }
    function p(e, t) {
      var n = t.responsePhase;
      h(e.id.remote, {
        kind: "render",
        response: e,
        responsePhase: n,
        type: e.type,
      });
    }
    function _(e) {
      o("WAWebBotUtils").isHatchBot(e) &&
        o("WAWebHatchInteractionQPLChatVisibility").showHatchInteractionChat(e);
    }
    function f(e) {
      (o("WAWebHatchInteractionQPLChatVisibility").hideHatchInteractionChat(e),
        h(e, { chatId: e, kind: "chat_hidden" }));
    }
    function g() {
      h(o("WAWebBotUtils").HATCH_BOT_FBID_WID, { kind: "page_hidden" });
    }
    function h(e, t) {
      var n = s != null || t.kind === "send";
      if (
        !(
          !n ||
          !o("WAWebHatchInteractionQPLGating").isHatchInteractionLoggingChat(e)
        )
      ) {
        var r = s != null ? s : y();
        s = r;
        var a = o(
          "WAWebBotInteractionQPLClock",
        ).captureBotInteractionEventTime();
        r.then(function (e) {
          return e.handleHatchInteractionEvent({ capturedAt: a, event: t });
        }, C);
      }
    }
    function y() {
      var t = r("JSResourceForInteraction")("WAWebHatchInteractionQPLRecorder")
        .__setRef("WAWebHatchInteractionQPLEvents")
        .load();
      return (
        t.catch(function (n) {
          (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[hatch-interaction-qpl] turn logger failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("hatch-interaction-qpl-load-failed", { sampling: 0.01 }),
            s === t && (s = null));
        }),
        t
      );
    }
    function C() {}
    ((l.markHatchInteractionSend = u),
      (l.markHatchInteractionSendAck = c),
      (l.failHatchInteractionSend = d),
      (l.recordHatchInteractionReply = m),
      (l.markHatchInteractionRender = p),
      (l.markHatchInteractionChatShown = _),
      (l.markHatchInteractionChatHidden = f),
      (l.cancelHatchInteractionsForHiddenPage = g));
  },
  98,
);
