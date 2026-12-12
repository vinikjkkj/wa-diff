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
    "WAWebQplAbsoluteTime",
    "WAWebWamEnumMediaType",
    "WAWebWamMsgUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Set(),
      c = [],
      d = null,
      m = !1;
    function p(e) {
      N(
        e,
        function (t) {
          return t.maybeStartBotInteractionQpl(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function _(e) {
      N(
        e,
        function (t) {
          return t.markBotInteractionUploadStart(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function f(e) {
      N(e, function (t) {
        return t.markBotInteractionUploadEnd(e);
      });
    }
    function g(e, t) {
      N(
        e,
        function (n) {
          return n.failBotInteractionUpload(e, t);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function h(e, t) {
      N(e, function (n) {
        return n.cancelBotInteractionUpload(e, t);
      });
    }
    function y(e) {
      N(
        e,
        function (t) {
          return t.markBotInteractionRequestSent(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function C(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        o = r === void 0 ? !0 : r;
      N(e, function (t) {
        return t.markBotInteractionRequestAck(e, { isAccepted: o });
      });
    }
    function b(e, t) {
      N(e, function (n) {
        return n.failBotInteractionRequest(e, t);
      });
    }
    function v(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis;
      if (e.botResponseTargetId != null) {
        var o = R(e),
          a = P(r);
        A(function (e) {
          return e.recordBotInteractionResponse(o, a);
        });
      }
    }
    function S(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis,
        o = n.content,
        a = o === void 0 ? e : o;
      if (e.botResponseTargetId != null) {
        var i = R(e, a),
          l = P(r);
        A(function (e) {
          return e.recordUnrenderedBotInteractionResponse(i, l);
        });
      }
    }
    function R(e, t) {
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
        mediaType: $(e, t),
        reportsRenderEnd: o(
          "WAWebBotInteractionQPLRenderReporting",
        ).reportsRenderEnd(e),
        richResponse: a ? t.richResponse : null,
        t: a ? e.t : null,
        unifiedResponse: t.unifiedResponse,
      };
    }
    function L(e, t) {
      if ((t === void 0 && (t = {}), !!D(e))) {
        var n = x(e, t);
        A(function (t) {
          return t.markBotInteractionRenderEnd(e, n);
        });
      }
    }
    function E(e, t, n) {
      if ((n === void 0 && (n = {}), !!D(e))) {
        var r = x(e, n);
        A(function (n) {
          return n.failBotInteractionResponseRender(e, t, r);
        });
      }
    }
    function k(e, t) {
      if (D(e)) {
        var n = R(e);
        A(function (e) {
          return e.markBotInteractionRenderUnavailable(n, { reason: t });
        });
      }
    }
    function I(e) {
      u.delete(e);
    }
    function T(e, t) {
      return e.toString() + ":" + t;
    }
    function D(e) {
      var t = e.botResponseTargetId;
      return t != null && u.has(T(e.id.remote, t));
    }
    function x(e, t) {
      var n,
        r = t.responsePhase,
        o = t.unifiedResponse,
        a = "responsePhase" in t ? r : e.botEditType;
      return {
        responsePhase: a != null ? a : null,
        unifiedResponse:
          o !== void 0 ? o : (n = e.unifiedResponse) != null ? n : null,
      };
    }
    function $(e, t) {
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
    function P(e) {
      return {
        arrivalTimestamp:
          e != null
            ? o("WAWebQplAbsoluteTime").getQplTimestampFromUnixMs({
                unixTimeMs: e,
              })
            : null,
      };
    }
    function N(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.canStartBotRequestTiming,
        a = o === void 0 ? !1 : o;
      if (w(e)) {
        if (!a) {
          A(t);
          return;
        }
        var i = T(e.id.remote, e.id.id);
        (u.add(i),
          A(function (e) {
            return M({ manager: e, record: t, requestKey: i });
          }));
      }
    }
    function M(e) {
      var t = e.manager,
        n = e.record,
        r = e.requestKey;
      try {
        n(t);
      } finally {
        t.hasBotInteraction(r) ? u.add(r) : u.delete(r);
      }
    }
    function w(e) {
      return (
        [e.botGroupParticipant, e.to, e.invokedBotWid].some(function (e) {
          return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
        }) && !o("WAWebBotBaseGating").isBotInteractionQplKilled()
      );
    }
    function A(t) {
      if (!o("WAWebBotBaseGating").isBotInteractionQplKilled()) {
        if (
          (c.push({
            record: t,
            time: o(
              "WAWebBotInteractionQPLClock",
            ).captureBotInteractionEventTime(),
          }),
          d != null)
        ) {
          F(d);
          return;
        }
        m ||
          ((m = !0),
          r("JSResourceForInteraction")("WAWebBotInteractionQPLManager")
            .__setRef("WAWebBotInteractionQPLEvents")
            .load()
            .then(
              function (e) {
                ((d = e), F(e));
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
                  (c.length = 0),
                  u.clear(),
                  (m = !1));
              },
            ));
      }
    }
    function F(e) {
      for (
        var t = c.shift(),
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
            t = c.shift();
          };
        t != null;
      )
        n();
    }
    ((l.maybeStartBotInteractionQpl = p),
      (l.markBotInteractionUploadStart = _),
      (l.markBotInteractionUploadEnd = f),
      (l.failBotInteractionUpload = g),
      (l.cancelBotInteractionUpload = h),
      (l.markBotInteractionRequestSent = y),
      (l.markBotInteractionRequestAck = C),
      (l.failBotInteractionRequest = b),
      (l.recordBotInteractionResponse = v),
      (l.recordUnrenderedBotInteractionResponse = S),
      (l.createBotInteractionResponseSnapshot = R),
      (l.markBotInteractionRenderEnd = L),
      (l.failBotInteractionResponseRender = E),
      (l.markBotInteractionRenderUnavailable = k),
      (l.markBotInteractionRequestEnded = I),
      (l.getBotInteractionQplCorrelationKey = T));
  },
  98,
);
