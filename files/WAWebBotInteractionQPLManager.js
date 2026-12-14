__d(
  "WAWebBotInteractionQPLManager",
  [
    "WAWebBotInteractionQPLContext",
    "WAWebBotInteractionQPLEvents",
    "WAWebBotInteractionQPLLifecycle",
    "WAWebBotInteractionQPLResponsePhases",
    "WAWebBotResponseQPLUtils",
    "WAWebBotUnifiedResponseGating",
    "WAWebBotUtils",
    "WAWebUnifiedResponseUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o(
        "WAWebBotInteractionQPLContext",
      ).getBotInteractionQplRequestContext(e);
      if (t == null) {
        o("WAWebBotInteractionQPLEvents").markBotInteractionRequestEnded(
          o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(e),
        );
        return;
      }
      o("WAWebBotInteractionQPLLifecycle").maybeStartBotInteractionQplLifecycle(
        t,
      );
    }
    function s(e) {
      return o("WAWebBotInteractionQPLLifecycle").hasBotInteractionQplLifecycle(
        e,
      );
    }
    function u(t) {
      (e(t),
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplUploadStart({
          collectionKey: o(
            "WAWebBotInteractionQPLContext",
          ).getBotInteractionQplCollectionKey(t),
          uploadRequestKey: o(
            "WAWebBotInteractionQPLContext",
          ).getBotInteractionQplRequestKey(t),
        }));
    }
    function c(e) {
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplUploadEnd({
        collectionKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplCollectionKey(e),
        uploadRequestKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKey(e),
      });
    }
    function d(t, n) {
      (e(t),
        o("WAWebBotInteractionQPLLifecycle").failBotInteractionQplUpload({
          collectionKey: o(
            "WAWebBotInteractionQPLContext",
          ).getBotInteractionQplCollectionKey(t),
          failReason: n,
          uploadRequestKey: o(
            "WAWebBotInteractionQPLContext",
          ).getBotInteractionQplRequestKey(t),
        }));
    }
    function m(e, t) {
      o("WAWebBotInteractionQPLLifecycle").cancelBotInteractionQplUpload({
        cancelReason: t,
        collectionKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplCollectionKey(e),
        uploadRequestKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKey(e),
      });
    }
    function p(t) {
      (e(t),
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestSent(
          o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(t),
        ));
    }
    function _(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r;
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestAck(
        o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(e),
        { isAccepted: a },
      );
    }
    function f(e, t) {
      o("WAWebBotInteractionQPLLifecycle").failBotInteractionQplRequest({
        collectionKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplCollectionKey(e),
        failReason: t,
        requestKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKey(e),
      });
    }
    function g(e, t) {
      if (
        (t === void 0 && (t = {}),
        o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e))
      ) {
        R(e, "rich_response_unparsed", t);
        return;
      }
      if (e.reportsBotInteractionRenderEnd) {
        C(e, t);
        return;
      }
      S(e, babelHelpers.extends({}, t, { reason: "render_end_not_reported" }));
    }
    function h(e, t) {
      if (
        (t === void 0 && (t = {}),
        o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e))
      ) {
        R(e, "rich_response_unparsed", t);
        return;
      }
      S(
        e,
        babelHelpers.extends({}, t, {
          isVisible: !1,
          reason: "message_not_rendered",
        }),
      );
    }
    function y(e, t) {
      o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplResponseReceived(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        { phase: t },
      );
    }
    function C(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.arrivalTimestamp,
        a = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        i = e.botEditType,
        l = r != null ? r : void 0;
      if (!k(e, a, i, { timestamp: l })) {
        if (i == null) {
          o(
            "WAWebBotInteractionQPLLifecycle",
          ).markBotInteractionQplResponseReceived(a, {
            phase: i,
            timestamp: l,
          });
          return;
        }
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplResponsePoint(
          a,
          {
            getAnnotations: function (n) {
              return T(e, n);
            },
            phase: i,
            timestamp: l,
          },
        );
      }
    }
    function b(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.responsePhase,
        a = n.unifiedResponse,
        i = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        l = r !== void 0 ? r : e.botEditType;
      k(I(e, a), i, l) ||
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRenderEnd(i, {
          responsePhase: l,
        });
    }
    function v(e) {
      var t = e.response,
        n = e.stage;
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplJarvisLoadPoint(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(t),
        { stage: n },
      );
    }
    function S(e, t) {
      var n = t.arrivalTimestamp,
        r = t.isVisible,
        a = r === void 0 ? !0 : r,
        i = t.reason,
        l = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        s = e.botEditType,
        u = n != null ? n : void 0;
      k(e, l, s, { timestamp: u }) ||
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplRenderUnavailable(l, {
          getAnnotations: function (n) {
            return T(e, n);
          },
          isVisible: a,
          reason: i,
          responsePhase: s,
          timestamp: u,
        });
    }
    function R(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.arrivalTimestamp,
        i = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        l = a != null ? a : void 0;
      (o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplResponseReceived(i, {
        phase: e.botEditType,
        timestamp: l,
      }),
        o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(i, {
          failReason: t,
          outcome: "parse_failure",
          timestamp: l,
        }));
    }
    function L(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.responsePhase,
        i = r.unifiedResponse,
        l = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e);
      k(I(e, i), l, a !== void 0 ? a : e.botEditType) ||
        o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(l, {
          failReason: t,
          outcome: "render_failure",
        });
    }
    function E(e, t) {
      return (
        o("WAWebBotUtils").isHatchBot(e) &&
        t != null &&
        o("WAWebUnifiedResponseUtils").isHatchProgressStatusOnly(t)
      );
    }
    function k(e, t, n, r) {
      var a = r === void 0 ? {} : r,
        i = a.timestamp;
      return n == null ||
        !o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(
          n,
        ) ||
        !E(e.id.remote, e.unifiedResponse)
        ? !1
        : (o(
            "WAWebBotInteractionQPLLifecycle",
          ).markBotInteractionQplProgressReceived(t, { timestamp: i }),
          !0);
    }
    function I(e, t) {
      return {
        id: e.id,
        unifiedResponse: t === void 0 ? e.unifiedResponse : t,
      };
    }
    function T(e, t) {
      var n = {
          bool: { is_streaming: D(t) },
          int: { media_type: e.mediaType },
        },
        r = x(t, e.unifiedResponse);
      return (r.length > 0 && (n.int_array = { response_content_types: r }), n);
    }
    function D(e) {
      return (
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.FirstContentResponse ||
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.InnerResponse
      );
    }
    function x(e, t) {
      return t == null
        ? []
        : $(
              e,
              o(
                "WAWebBotUnifiedResponseGating",
              ).getAiRichResponseContentTypesLoggingMode(),
            )
          ? o("WAWebBotResponseQPLUtils").getResponseContentTypes(t)
          : [];
    }
    function $(e, t) {
      return t ===
        o("WAWebBotUnifiedResponseGating").AiRichResponseContentTypesLoggingMode
          .Off
        ? !1
        : t ===
            o("WAWebBotUnifiedResponseGating")
              .AiRichResponseContentTypesLoggingMode.TerminalReplies
          ? P(e)
          : t ===
              o("WAWebBotUnifiedResponseGating")
                .AiRichResponseContentTypesLoggingMode.FirstAndTerminalReplies
            ? e ===
                o("WAWebBotInteractionQPLResponsePhases")
                  .BotInteractionQplResponsePoint.FirstContentResponse || P(e)
            : t ===
                o("WAWebBotUnifiedResponseGating")
                  .AiRichResponseContentTypesLoggingMode.AllReplies
              ? !0
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    function P(e) {
      return (
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.LastResponse ||
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.FullResponse
      );
    }
    ((l.maybeStartBotInteractionQpl = e),
      (l.hasBotInteraction = s),
      (l.markBotInteractionUploadStart = u),
      (l.markBotInteractionUploadEnd = c),
      (l.failBotInteractionUpload = d),
      (l.cancelBotInteractionUpload = m),
      (l.markBotInteractionRequestSent = p),
      (l.markBotInteractionRequestAck = _),
      (l.failBotInteractionRequest = f),
      (l.recordBotInteractionResponse = g),
      (l.recordUnrenderedBotInteractionResponse = h),
      (l.markBotInteractionResponseReceived = y),
      (l.markBotInteractionResponsePoint = C),
      (l.markBotInteractionRenderEnd = b),
      (l.markBotInteractionJarvisLoadPoint = v),
      (l.markBotInteractionRenderUnavailable = S),
      (l.failBotInteractionResponseParse = R),
      (l.failBotInteractionResponseRender = L),
      (l.isBotInteractionResponseSuppressed = E));
  },
  98,
);
