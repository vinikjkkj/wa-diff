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
      B(
        e,
        function (t) {
          return t.maybeStartBotInteractionQpl(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function _(e) {
      B(
        e,
        function (t) {
          return t.markBotInteractionUploadStart(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function f(e) {
      B(e, function (t) {
        return t.markBotInteractionUploadEnd(e);
      });
    }
    function g(e, t) {
      B(
        e,
        function (n) {
          return n.failBotInteractionUpload(e, t);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function h(e, t) {
      B(e, function (n) {
        return n.cancelBotInteractionUpload(e, t);
      });
    }
    function y() {
      u.size > 0 &&
        U(function (e) {
          return e.cancelOpenBotInteractionsForHiddenPage();
        });
    }
    function C(e) {
      B(
        e,
        function (t) {
          return t.markBotInteractionRequestSent(e);
        },
        { canStartBotRequestTiming: !0 },
      );
    }
    function b(e, t) {
      (t === void 0 && (t = {}),
        B(e, function (n) {
          return n.markBotInteractionRequestAck(e, t);
        }));
    }
    function v(e, t) {
      B(e, function (n) {
        return n.failBotInteractionRequest(e, t);
      });
    }
    function S(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.clientReceivedTsMillis,
        o = n.editProcessingTsMillis;
      if (e.botResponseTargetId != null) {
        var a = L(e),
          i = F(r, o);
        U(function (e) {
          return e.recordBotInteractionResponse(a, i);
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
        U(function (e) {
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
        t: e.t,
        unifiedResponse: t.unifiedResponse,
      };
    }
    function E(e, t) {
      if ((t === void 0 && (t = {}), !!N(e))) {
        var n = w(e, t);
        U(function (t) {
          return t.markBotInteractionRenderEnd(e, n);
        });
      }
    }
    function k(e, t, n) {
      if ((n === void 0 && (n = {}), !!N(e))) {
        var r = w(e, n);
        U(function (n) {
          return n.failBotInteractionResponseRender(e, t, r);
        });
      }
    }
    function I(e, t) {
      if (N(e)) {
        var n = L(e);
        U(function (e) {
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
        U(function (e) {
          return e.markBotInteractionJarvisLoadPoint({ response: t, stage: n });
        });
    }
    function w(e, t) {
      var n,
        r,
        o = t.responsePhase,
        a = t.unifiedResponse,
        i = "responsePhase" in t ? o : e.botEditType;
      return {
        responsePhase: i != null ? i : null,
        t: (n = e.t) != null ? n : null,
        unifiedResponse:
          a !== void 0 ? a : (r = e.unifiedResponse) != null ? r : null,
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
    function F(e, t) {
      if (e == null) return { arrivalTimestamp: null, editProcessing: null };
      var n = o("WAWebQplAbsoluteTime").getQplTimestampFromUnixMs({
        unixTimeMs: e,
      });
      return {
        arrivalTimestamp: n,
        editProcessing: O({ clockOffset: n - e, editProcessingTsMillis: t }),
      };
    }
    function O(e) {
      var t = e.clockOffset,
        n = e.editProcessingTsMillis;
      if (n == null) return null;
      var r = n.applyBeganTsMillis,
        o = n.editReadyTsMillis,
        a = n.modelUpdatedTsMillis;
      return {
        applyBeganTimestamp: r + t,
        editReadyTimestamp: o == null ? null : o + t,
        modelUpdatedTimestamp: a == null ? null : a + t,
      };
    }
    function B(e, t, n) {
      var r = n === void 0 ? {} : n,
        o = r.canStartBotRequestTiming,
        a = o === void 0 ? !1 : o;
      if (q(e)) {
        if (!a) {
          U(t);
          return;
        }
        var i = P(e.id.remote, e.id.id);
        (u.add(i),
          U(function (e) {
            return W({ manager: e, record: t, requestKey: i });
          }));
      }
    }
    function W(e) {
      var t = e.manager,
        n = e.record,
        r = e.requestKey;
      try {
        n(t);
      } finally {
        t.hasBotInteraction(r) ? u.add(r) : u.delete(r);
      }
    }
    function q(e) {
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
    function U(t) {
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
          V(d);
          return;
        }
        m ||
          ((m = !0),
          r("JSResourceForInteraction")("WAWebBotInteractionQPLManager")
            .__setRef("WAWebBotInteractionQPLEvents")
            .load()
            .then(
              function (e) {
                ((d = e), V(e));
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
    function V(e) {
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
