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
      F(
        e,
        function (t) {
          return t.maybeStartBotInteractionQpl(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function _(e) {
      F(
        e,
        function (t) {
          return t.markBotInteractionUploadStart(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function f(e) {
      F(e, function (t) {
        return t.markBotInteractionUploadEnd(e);
      });
    }
    function g(e, t) {
      F(
        e,
        function (n) {
          return n.failBotInteractionUpload(e, t);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function h(e, t) {
      F(e, function (n) {
        return n.cancelBotInteractionUpload(e, t);
      });
    }
    function y(e) {
      F(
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
      F(e, function (t) {
        return t.markBotInteractionRequestAck(e, { isAccepted: o });
      });
    }
    function b(e, t) {
      F(e, function (n) {
        return n.failBotInteractionRequest(e, t);
      });
    }
    function v(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis;
      if (e.botResponseTargetId != null) {
        var o = R(e),
          a = A(r);
        W(function (e) {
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
          l = A(r);
        W(function (e) {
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
        mediaType: w(e, t),
        reportsBotInteractionRenderEnd: o(
          "WAWebBotInteractionQPLRenderReporting",
        ).canReportBotInteractionRenderEnd(e),
        richResponse: a ? t.richResponse : null,
        t: a ? e.t : null,
        unifiedResponse: t.unifiedResponse,
      };
    }
    function L(e, t) {
      if ((t === void 0 && (t = {}), !!P(e))) {
        var n = M(e, t);
        W(function (t) {
          return t.markBotInteractionRenderEnd(e, n);
        });
      }
    }
    function E(e, t, n) {
      if ((n === void 0 && (n = {}), !!P(e))) {
        var r = M(e, n);
        W(function (n) {
          return n.failBotInteractionResponseRender(e, t, r);
        });
      }
    }
    function k(e, t) {
      if (P(e)) {
        var n = R(e);
        W(function (e) {
          return e.markBotInteractionRenderUnavailable(n, { reason: t });
        });
      }
    }
    function I(e) {
      N({ response: e, stage: "start" });
    }
    function T(e) {
      N({ response: e, stage: "end" });
    }
    function D(e) {
      N({ response: e, stage: "fail" });
    }
    function x(e) {
      u.delete(e);
    }
    function $(e, t) {
      return e.toString() + ":" + t;
    }
    function P(e) {
      var t = e.botResponseTargetId;
      return t != null && u.has($(e.id.remote, t));
    }
    function N(e) {
      var t = e.response,
        n = e.stage;
      P(t) &&
        W(function (e) {
          return e.markBotInteractionJarvisLoadPoint({ response: t, stage: n });
        });
    }
    function M(e, t) {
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
    function w(e, t) {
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
    function A(e) {
      return {
        arrivalTimestamp:
          e != null
            ? o("WAWebQplAbsoluteTime").getQplTimestampFromUnixMs({
                unixTimeMs: e,
              })
            : null,
      };
    }
    function F(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.canStartBotRequestTiming,
        a = o === void 0 ? !1 : o;
      if (B(e)) {
        if (!a) {
          W(t);
          return;
        }
        var i = $(e.id.remote, e.id.id);
        (u.add(i),
          W(function (e) {
            return O({ manager: e, record: t, requestKey: i });
          }));
      }
    }
    function O(e) {
      var t = e.manager,
        n = e.record,
        r = e.requestKey;
      try {
        n(t);
      } finally {
        t.hasBotInteraction(r) ? u.add(r) : u.delete(r);
      }
    }
    function B(e) {
      return (
        [e.botGroupParticipant, e.to, e.invokedBotWid].some(function (e) {
          return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
        }) && !o("WAWebBotBaseGating").isBotInteractionQplKilled()
      );
    }
    function W(t) {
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
          q(d);
          return;
        }
        m ||
          ((m = !0),
          r("JSResourceForInteraction")("WAWebBotInteractionQPLManager")
            .__setRef("WAWebBotInteractionQPLEvents")
            .load()
            .then(
              function (e) {
                ((d = e), q(e));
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
    function q(e) {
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
      (l.markBotInteractionJarvisLoadStart = I),
      (l.markBotInteractionJarvisLoadEnd = T),
      (l.markBotInteractionJarvisLoadFail = D),
      (l.markBotInteractionRequestEnded = x),
      (l.getBotInteractionQplCorrelationKey = $));
  },
  98,
);
