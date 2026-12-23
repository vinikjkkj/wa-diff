__d(
  "WAWebBotInteractionQPLManager",
  [
    "WAWebBotInteractionQPLContext",
    "WAWebBotInteractionQPLEvents",
    "WAWebBotInteractionQPLLifecycle",
    "WAWebBotInteractionQPLResponsePhases",
    "WAWebBotResponseQPLUtils",
    "WAWebBotUnifiedResponseGating",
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
      (t === void 0 && (t = {}),
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestAck(
          o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(e),
          t,
        ));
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
        a = n.editProcessing,
        i = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        l = e.botEditType,
        s = r != null ? r : void 0;
      if (k(e, l)) {
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplProgressReceived(i, {
          isRenderReported: !0,
          timestamp: s,
        });
        return;
      }
      if (l == null) {
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplResponseReceived(i, { phase: l, timestamp: s });
        return;
      }
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplResponsePoint(
        i,
        {
          editProcessing: a,
          getAnnotations: function (n) {
            return I(e, n);
          },
          phase: l,
          timestamp: s,
        },
      );
    }
    function v(e, t) {
      t === void 0 && (t = {});
      var n = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        r = t,
        a = r.responsePhase,
        i = a !== void 0 ? a : e.botEditType;
      if (k(e, i, t)) {
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplProgressRenderEnd(n);
        return;
      }
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRenderEnd(n, {
        responsePhase: i,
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
      if (k(e, s)) {
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplProgressReceived(l, { timestamp: u });
        return;
      }
      o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplRenderUnavailable(l, {
        getAnnotations: function (n) {
          return I(e, n);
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
      n === void 0 && (n = {});
      var r = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        a = n,
        i = a.responsePhase,
        l = i !== void 0 ? i : e.botEditType;
      if (k(e, l, n)) {
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplProgressReceived(r);
        return;
      }
      o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(r, {
        failReason: t,
        outcome: "render_failure",
      });
    }
    function k(e, t, n) {
      var r,
        a,
        i = n === void 0 ? {} : n,
        l = i.t,
        s = l === void 0 ? ((r = e.t) != null ? r : null) : l,
        u = i.unifiedResponse,
        c = u === void 0 ? ((a = e.unifiedResponse) != null ? a : null) : u;
      return (
        t != null &&
        o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(t) &&
        c != null &&
        o("WAWebUnifiedResponseUtils").hasWalkableUnifiedSections(c) &&
        o("WAWebUnifiedResponseUtils").isProgressStatusOnly(c) &&
        o("WAWebUnifiedResponseUtils").canDisplayUnifiedResponse({
          unifiedResponse: c,
          t: s,
        })
      );
    }
    function I(e, t) {
      var n = {
          bool: { is_streaming: T(t) },
          int: { media_type: e.mediaType },
        },
        r = D(t, e.unifiedResponse);
      return (r.length > 0 && (n.int_array = { response_content_types: r }), n);
    }
    function T(e) {
      return (
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.FirstContentResponse ||
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.InnerResponse
      );
    }
    function D(e, t) {
      return t == null
        ? []
        : x(
              e,
              o(
                "WAWebBotUnifiedResponseGating",
              ).getAiRichResponseContentTypesLoggingMode(),
            ) && o("WAWebUnifiedResponseUtils").hasWalkableUnifiedSections(t)
          ? o("WAWebBotResponseQPLUtils").getResponseContentTypes(t)
          : [];
    }
    function x(e, t) {
      return t ===
        o("WAWebBotUnifiedResponseGating").AiRichResponseContentTypesLoggingMode
          .Off
        ? !1
        : t ===
            o("WAWebBotUnifiedResponseGating")
              .AiRichResponseContentTypesLoggingMode.TerminalReplies
          ? $(e)
          : t ===
              o("WAWebBotUnifiedResponseGating")
                .AiRichResponseContentTypesLoggingMode.FirstAndTerminalReplies
            ? e ===
                o("WAWebBotInteractionQPLResponsePhases")
                  .BotInteractionQplResponsePoint.FirstContentResponse || $(e)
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
    function $(e) {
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
      (l.failBotInteractionResponseRender = E));
  },
  98,
);
