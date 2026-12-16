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
    function p() {
      o(
        "WAWebBotInteractionQPLLifecycle",
      ).cancelBotInteractionQplsForHiddenPage();
    }
    function _(t) {
      (e(t),
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestSent(
          o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(t),
        ));
    }
    function f(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r;
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestAck(
        o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(e),
        { isAccepted: a },
      );
    }
    function g(e, t) {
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
    function h(e, t) {
      if (
        (t === void 0 && (t = {}),
        o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e))
      ) {
        L(e, "rich_response_unparsed", t);
        return;
      }
      if (e.reportsBotInteractionRenderEnd) {
        b(e, t);
        return;
      }
      R(e, babelHelpers.extends({}, t, { reason: "render_end_not_reported" }));
    }
    function y(e, t) {
      if (
        (t === void 0 && (t = {}),
        o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e))
      ) {
        L(e, "rich_response_unparsed", t);
        return;
      }
      R(
        e,
        babelHelpers.extends({}, t, {
          isVisible: !1,
          reason: "message_not_rendered",
        }),
      );
    }
    function C(e, t) {
      o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplResponseReceived(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        { phase: t },
      );
    }
    function b(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.arrivalTimestamp,
        a = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        i = e.botEditType,
        l = r != null ? r : void 0;
      if (!I(e, a, i, { timestamp: l })) {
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
              return D(e, n);
            },
            phase: i,
            timestamp: l,
          },
        );
      }
    }
    function v(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.responsePhase,
        a = n.unifiedResponse,
        i = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        l = r !== void 0 ? r : e.botEditType;
      I(T(e, a), i, l) ||
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRenderEnd(i, {
          responsePhase: l,
        });
    }
    function S(e) {
      var t = e.response,
        n = e.stage;
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplJarvisLoadPoint(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(t),
        { stage: n },
      );
    }
    function R(e, t) {
      var n = t.arrivalTimestamp,
        r = t.isVisible,
        a = r === void 0 ? !0 : r,
        i = t.reason,
        l = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        s = e.botEditType,
        u = n != null ? n : void 0;
      I(e, l, s, { timestamp: u }) ||
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplRenderUnavailable(l, {
          getAnnotations: function (n) {
            return D(e, n);
          },
          isVisible: a,
          reason: i,
          responsePhase: s,
          timestamp: u,
        });
    }
    function L(e, t, n) {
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
    function E(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.responsePhase,
        i = r.unifiedResponse,
        l = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e);
      I(T(e, i), l, a !== void 0 ? a : e.botEditType) ||
        o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(l, {
          failReason: t,
          outcome: "render_failure",
        });
    }
    function k(e, t) {
      return (
        o("WAWebBotUtils").isHatchBot(e) &&
        t != null &&
        o("WAWebUnifiedResponseUtils").isHatchProgressStatusOnly(t)
      );
    }
    function I(e, t, n, r) {
      var a = r === void 0 ? {} : r,
        i = a.timestamp;
      return n == null ||
        !o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(
          n,
        ) ||
        !k(e.id.remote, e.unifiedResponse)
        ? !1
        : (o(
            "WAWebBotInteractionQPLLifecycle",
          ).markBotInteractionQplProgressReceived(t, { timestamp: i }),
          !0);
    }
    function T(e, t) {
      return {
        id: e.id,
        unifiedResponse: t === void 0 ? e.unifiedResponse : t,
      };
    }
    function D(e, t) {
      var n = {
          bool: { is_streaming: x(t) },
          int: { media_type: e.mediaType },
        },
        r = $(t, e.unifiedResponse);
      return (r.length > 0 && (n.int_array = { response_content_types: r }), n);
    }
    function x(e) {
      return (
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.FirstContentResponse ||
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.InnerResponse
      );
    }
    function $(e, t) {
      return t == null
        ? []
        : P(
              e,
              o(
                "WAWebBotUnifiedResponseGating",
              ).getAiRichResponseContentTypesLoggingMode(),
            )
          ? o("WAWebBotResponseQPLUtils").getResponseContentTypes(t)
          : [];
    }
    function P(e, t) {
      return t ===
        o("WAWebBotUnifiedResponseGating").AiRichResponseContentTypesLoggingMode
          .Off
        ? !1
        : t ===
            o("WAWebBotUnifiedResponseGating")
              .AiRichResponseContentTypesLoggingMode.TerminalReplies
          ? N(e)
          : t ===
              o("WAWebBotUnifiedResponseGating")
                .AiRichResponseContentTypesLoggingMode.FirstAndTerminalReplies
            ? e ===
                o("WAWebBotInteractionQPLResponsePhases")
                  .BotInteractionQplResponsePoint.FirstContentResponse || N(e)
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
    function N(e) {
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
      (l.cancelOpenBotInteractionsForHiddenPage = p),
      (l.markBotInteractionRequestSent = _),
      (l.markBotInteractionRequestAck = f),
      (l.failBotInteractionRequest = g),
      (l.recordBotInteractionResponse = h),
      (l.recordUnrenderedBotInteractionResponse = y),
      (l.markBotInteractionResponseReceived = C),
      (l.markBotInteractionResponsePoint = b),
      (l.markBotInteractionRenderEnd = v),
      (l.markBotInteractionJarvisLoadPoint = S),
      (l.markBotInteractionRenderUnavailable = R),
      (l.failBotInteractionResponseParse = L),
      (l.failBotInteractionResponseRender = E),
      (l.isBotInteractionResponseSuppressed = k));
  },
  98,
);
