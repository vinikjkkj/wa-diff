__d(
  "WAWebBotInteractionQPLEvents",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBotBaseGating",
    "WAWebBotInteractionQPLClock",
    "WAWebBotInteractionQPLRenderReporting",
    "WAWebBotTypes",
    "WAWebBotUtils",
    "WAWebWamEnumMediaType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [],
      c = null,
      d = !1;
    function m(e) {
      L(e, function (t) {
        return t.maybeStartBotInteractionQpl(e);
      });
    }
    function p(e) {
      L(e, function (t) {
        return t.markBotInteractionUploadStart(e);
      });
    }
    function _(e) {
      L(e, function (t) {
        return t.markBotInteractionUploadEnd(e);
      });
    }
    function f(e, t) {
      L(e, function (n) {
        return n.failBotInteractionUpload(e, t);
      });
    }
    function g(e, t) {
      L(e, function (n) {
        return n.cancelBotInteractionUpload(e, t);
      });
    }
    function h(e) {
      L(e, function (t) {
        return t.markBotInteractionRequestSent(e);
      });
    }
    function y(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        o = r === void 0 ? !0 : r;
      L(e, function (t) {
        return t.markBotInteractionRequestAck(e, { isAccepted: o });
      });
    }
    function C(e, t) {
      L(e, function (n) {
        return n.failBotInteractionRequest(e, t);
      });
    }
    function b(e) {
      if (e.botResponseTargetId != null) {
        var t = S(e);
        k(function (e) {
          return e.recordBotInteractionResponse(t);
        });
      }
    }
    function v(e, t) {
      var n = t.content;
      if (e.botResponseTargetId != null) {
        var r = S(e, n);
        k(function (e) {
          return e.recordUnrenderedBotInteractionResponse(r);
        });
      }
    }
    function S(e, t) {
      t === void 0 && (t = e);
      var n = t,
        r = n.botEditType,
        a =
          r === o("WAWebBotTypes").BotMsgEditType.LAST ||
          r === o("WAWebBotTypes").BotMsgEditType.FULL;
      return {
        botEditType: r,
        botResponseTargetId: e.botResponseTargetId,
        id: e.id,
        mediaType: R(e, t),
        reportsRenderEnd: o(
          "WAWebBotInteractionQPLRenderReporting",
        ).reportsRenderEnd(e),
        richResponse: a ? t.richResponse : null,
        t: a ? e.t : null,
        unifiedResponse: t.unifiedResponse,
      };
    }
    function R(e, t) {
      var n;
      return t === e
        ? o("WAWebWamMsgUtils").getWamMediaType(e)
        : (function (n) {
            if (n === "image")
              return o("WAWebWamEnumMediaType").MEDIA_TYPE.PHOTO;
            if (n === "video") {
              var r;
              return ((r = t.isGif) != null ? r : e.isGif) === !0
                ? o("WAWebWamEnumMediaType").MEDIA_TYPE.GIF
                : o("WAWebWamEnumMediaType").MEDIA_TYPE.VIDEO;
            }
            return n === "chat" && e.isDynamicReplyButtonsMsg !== !0
              ? o("WAWebWamMsgUtils").getChatWamMediaType(t.matchedText)
              : n === "audio"
                ? o("WAWebWamEnumMediaType").MEDIA_TYPE.AUDIO
                : n === "document"
                  ? o("WAWebWamEnumMediaType").MEDIA_TYPE.DOCUMENT
                  : n === "ptt"
                    ? o("WAWebWamEnumMediaType").MEDIA_TYPE.PTT
                    : n === "sticker"
                      ? o("WAWebWamEnumMediaType").MEDIA_TYPE.STICKER
                      : o("WAWebWamMsgUtils").getWamMediaType(e);
          })((n = t.type) != null ? n : e.type);
    }
    function L(e, t) {
      E(e) && k(t);
    }
    function E(e) {
      return (
        [e.botGroupParticipant, e.to, e.invokedBotWid].some(function (e) {
          return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
        }) && !o("WAWebBotBaseGating").isBotInteractionQplKilled()
      );
    }
    function k(t) {
      if (!o("WAWebBotBaseGating").isBotInteractionQplKilled()) {
        if (
          (u.push({
            record: t,
            time: o(
              "WAWebBotInteractionQPLClock",
            ).captureBotInteractionEventTime(),
          }),
          c != null)
        ) {
          I(c);
          return;
        }
        d ||
          ((d = !0),
          r("JSResourceForInteraction")("WAWebBotInteractionQPLManager")
            .__setRef("WAWebBotInteractionQPLEvents")
            .load()
            .then(
              function (e) {
                ((c = e), I(e));
              },
              function (t) {
                (o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[bot-interaction-qpl] recorder failed to load",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("bot-interaction-qpl-recorder-load-failed", {
                    sampling: 0.01,
                  }),
                  (u.length = 0),
                  (d = !1));
              },
            ));
      }
    }
    function I(e) {
      for (
        var t = u.shift(),
          n = function () {
            var n = t,
              a = n.record,
              i = n.time;
            try {
              o("WAWebBotInteractionQPLClock").runAtBotInteractionEventTime(
                i,
                function () {
                  return a(e);
                },
              );
            } catch (e) {
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[bot-interaction-qpl] failed to record an event",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("bot-interaction-qpl-record-event-failed", {
                  sampling: 0.01,
                });
            }
            t = u.shift();
          };
        t != null;
      )
        n();
    }
    ((l.maybeStartBotInteractionQpl = m),
      (l.markBotInteractionUploadStart = p),
      (l.markBotInteractionUploadEnd = _),
      (l.failBotInteractionUpload = f),
      (l.cancelBotInteractionUpload = g),
      (l.markBotInteractionRequestSent = h),
      (l.markBotInteractionRequestAck = y),
      (l.failBotInteractionRequest = C),
      (l.recordBotInteractionResponse = b),
      (l.recordUnrenderedBotInteractionResponse = v),
      (l.createBotInteractionResponseSnapshot = S));
  },
  98,
);
