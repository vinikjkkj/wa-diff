__d(
  "WAWebHatchInteractionQPLRecorder",
  [
    "WALogger",
    "WAWebBotInteractionQPLClock",
    "WAWebBotTypes",
    "WAWebHatchInteractionQPLManager",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebQplAbsoluteTime",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Set([
        (s = o("WAWebMsgType")).MSG_TYPE.CHAT,
        s.MSG_TYPE.RICH_RESPONSE,
      ]),
      c = new Set([
        s.MSG_TYPE.AUDIO,
        s.MSG_TYPE.CHAT,
        s.MSG_TYPE.DOCUMENT,
        s.MSG_TYPE.IMAGE,
        s.MSG_TYPE.LOADING_MEDIA,
        s.MSG_TYPE.LOCATION,
        s.MSG_TYPE.MULTI_VCARD,
        s.MSG_TYPE.POLL_CREATION,
        s.MSG_TYPE.PTT,
        s.MSG_TYPE.PTV,
        s.MSG_TYPE.RICH_RESPONSE,
        s.MSG_TYPE.STICKER,
        s.MSG_TYPE.VCARD,
        s.MSG_TYPE.VIDEO,
      ]);
    function d(t) {
      var n = t.capturedAt,
        a = t.event;
      try {
        o("WAWebBotInteractionQPLClock").runAtBotInteractionEventTime(
          n,
          function () {
            return m(a);
          },
        );
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-interaction-qpl] failed to record an event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("hatch-interaction-qpl-record-event-failed", {
            sampling: 0.01,
          });
      }
    }
    function m(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "send" &&
          "isOffline" in t &&
          "request" in t &&
          "type" in t
        ) {
          var n = t.isOffline,
            r = t.request,
            a = t.type;
          _(r, a) &&
            o("WAWebHatchInteractionQPLManager").markHatchInteractionSend({
              isOffline: n,
              request: r,
            });
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "send_ack" &&
          "isAccepted" in t &&
          "messageId" in t
        ) {
          var i = t.isAccepted,
            l = t.messageId;
          i &&
            o("WAWebHatchInteractionQPLManager").markHatchInteractionSendAck(l);
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "send_failure" &&
          "messageId" in t
        ) {
          var s = t.messageId;
          o("WAWebHatchInteractionQPLManager").failHatchInteractionSend(s);
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "reply"
        ) {
          var u = t;
          p(u);
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "render" &&
          "response" in t &&
          "responsePhase" in t &&
          "type" in t
        ) {
          var c = t.response,
            d = t.responsePhase,
            m = t.type;
          f(c, m) &&
            o("WAWebHatchInteractionQPLManager").markHatchInteractionRender({
              isFinalContent:
                d !== o("WAWebBotTypes").BotMsgEditType.FIRST &&
                d !== o("WAWebBotTypes").BotMsgEditType.INNER,
              replyId: c.id.id,
            });
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "chat_hidden" &&
          "chatId" in t
        ) {
          var g = t.chatId;
          o("WAWebHatchInteractionQPLManager").markHatchInteractionChatHidden(
            g,
          );
          break e;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "page_hidden"
        ) {
          o(
            "WAWebHatchInteractionQPLManager",
          ).cancelHatchInteractionsForHiddenPage();
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    function p(e) {
      var t = e.botEditType,
        n = e.clientReceivedTsMillis,
        r = e.isChatVisible,
        a = e.reply,
        i = e.type;
      f(a, i) &&
        o("WAWebHatchInteractionQPLManager").recordHatchInteractionReply({
          arrivalTimestamp:
            n == null
              ? null
              : o("WAWebQplAbsoluteTime").getQplTimestampFromUnixMs({
                  unixTimeMs: n,
                }),
          chatId: a.id.remote,
          contentType: String(o("WAWebWamMsgUtils").getWamMediaType(a)),
          awaitsRender: r && i != null && u.has(i),
          replyId: a.id.id,
          stage: t != null ? t : o("WAWebBotTypes").BotMsgEditType.FULL,
        });
    }
    function _(e, t) {
      return e.id.fromMe && g(t);
    }
    function f(e, t) {
      return (
        o("WAWebMsgGetters").getIsHatchBotResponse(e) &&
        !o("WAWebMsgGetters").getIsBotProactiveMessage(e) &&
        g(t)
      );
    }
    function g(e) {
      return e != null && c.has(e);
    }
    l.handleHatchInteractionEvent = d;
  },
  98,
);
