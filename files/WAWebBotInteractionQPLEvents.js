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
    "WAWebHatchInteractionQPLGating",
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
      O(
        e,
        function (t) {
          return t.maybeStartBotInteractionQpl(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function _(e) {
      O(
        e,
        function (t) {
          return t.markBotInteractionUploadStart(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function f(e) {
      O(e, function (t) {
        return t.markBotInteractionUploadEnd(e);
      });
    }
    function g(e, t) {
      O(
        e,
        function (n) {
          return n.failBotInteractionUpload(e, t);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function h(e, t) {
      O(e, function (n) {
        return n.cancelBotInteractionUpload(e, t);
      });
    }
    function y() {
      u.size > 0 &&
        q(function (e) {
          return e.cancelOpenBotInteractionsForHiddenPage();
        });
    }
    function C(e) {
      O(
        e,
        function (t) {
          return t.markBotInteractionRequestSent(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function b(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        o = r === void 0 ? !0 : r;
      O(e, function (t) {
        return t.markBotInteractionRequestAck(e, { isAccepted: o });
      });
    }
    function v(e, t) {
      O(e, function (n) {
        return n.failBotInteractionRequest(e, t);
      });
    }
    function S(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis;
      if (e.botResponseTargetId != null) {
        var o = L(e),
          a = F(r);
        q(function (e) {
          return e.recordBotInteractionResponse(o, a);
        });
      }
    }
    function R(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis,
        o = n.content,
        a = o === void 0 ? e : o;
      if (e.botResponseTargetId != null) {
        var i = L(e, a),
          l = F(r);
        q(function (e) {
          return e.recordUnrenderedBotInteractionResponse(i, l);
        });
      }
    }
    function L(e, t) {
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
        mediaType: A(e, t),
        reportsBotInteractionRenderEnd: o(
          "WAWebBotInteractionQPLRenderReporting",
        ).canReportBotInteractionRenderEnd(e),
        richResponse: a ? t.richResponse : null,
        t: a ? e.t : null,
        unifiedResponse: t.unifiedResponse,
      };
    }
    function E(e, t) {
      if ((t === void 0 && (t = {}), !!N(e))) {
        var n = w(e, t);
        q(function (t) {
          return t.markBotInteractionRenderEnd(e, n);
        });
      }
    }
    function k(e, t, n) {
      if ((n === void 0 && (n = {}), !!N(e))) {
        var r = w(e, n);
        q(function (n) {
          return n.failBotInteractionResponseRender(e, t, r);
        });
      }
    }
    function I(e, t) {
      if (N(e)) {
        var n = L(e);
        q(function (e) {
          return e.markBotInteractionRenderUnavailable(n, { reason: t });
        });
      }
    }
    function T(e) {
      M({ response: e, stage: "start" });
    }
    function D(e) {
      M({ response: e, stage: "end" });
    }
    function x(e) {
      M({ response: e, stage: "fail" });
    }
    function $(e) {
      u.delete(e);
    }
    function P(e, t) {
      return e.toString() + ":" + t;
    }
    function N(e) {
      var t = e.botResponseTargetId;
      return t != null && u.has(P(e.id.remote, t));
    }
    function M(e) {
      var t = e.response,
        n = e.stage;
      N(t) &&
        q(function (e) {
          return e.markBotInteractionJarvisLoadPoint({ response: t, stage: n });
        });
    }
    function w(e, t) {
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
    function A(e, t) {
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
    function F(e) {
      return {
        arrivalTimestamp:
          e != null
            ? o("WAWebQplAbsoluteTime").getQplTimestampFromUnixMs({
                unixTimeMs: e,
              })
            : null,
      };
    }
    function O(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.canStartBotRequestTiming,
        a = o === void 0 ? !1 : o;
      if (W(e)) {
        if (!a) {
          q(t);
          return;
        }
        var i = P(e.id.remote, e.id.id);
        (u.add(i),
          q(function (e) {
            return B({ manager: e, record: t, requestKey: i });
          }));
      }
    }
    function B(e) {
      var t = e.manager,
        n = e.record,
        r = e.requestKey;
      try {
        n(t);
      } finally {
        t.hasBotInteraction(r) ? u.add(r) : u.delete(r);
      }
    }
    function W(e) {
      return (
        [e.botGroupParticipant, e.to, e.invokedBotWid].some(function (e) {
          return e != null && o("WAWebBotUtils").isAnyMetaAiBot(e);
        }) &&
        !o("WAWebBotBaseGating").isBotInteractionQplKilled() &&
        !o("WAWebHatchInteractionQPLGating").isHatchInteractionLoggingChat(
          e.id.remote,
        )
      );
    }
    function q(t) {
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
          U(d);
          return;
        }
        m ||
          ((m = !0),
          r("JSResourceForInteraction")("WAWebBotInteractionQPLManager")
            .__setRef("WAWebBotInteractionQPLEvents")
            .load()
            .then(
              function (e) {
                ((d = e), U(e));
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
    function U(e) {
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
      (l.cancelOpenBotInteractionsForHiddenPage = y),
      (l.markBotInteractionRequestSent = C),
      (l.markBotInteractionRequestAck = b),
      (l.failBotInteractionRequest = v),
      (l.recordBotInteractionResponse = S),
      (l.recordUnrenderedBotInteractionResponse = R),
      (l.createBotInteractionResponseSnapshot = L),
      (l.markBotInteractionRenderEnd = E),
      (l.failBotInteractionResponseRender = k),
      (l.markBotInteractionRenderUnavailable = I),
      (l.markBotInteractionJarvisLoadStart = T),
      (l.markBotInteractionJarvisLoadEnd = D),
      (l.markBotInteractionJarvisLoadFail = x),
      (l.markBotInteractionRequestEnded = $),
      (l.getBotInteractionQplCorrelationKey = P));
  },
  98,
);
