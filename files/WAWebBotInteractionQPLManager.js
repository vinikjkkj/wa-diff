__d(
  "WAWebBotInteractionQPLManager",
  [
    "WAWebBotInteractionQPLContext",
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
      t != null &&
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).maybeStartBotInteractionQplLifecycle(t);
    }
    function s(t) {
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
    function u(e) {
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplUploadEnd({
        collectionKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplCollectionKey(e),
        uploadRequestKey: o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKey(e),
      });
    }
    function c(t, n) {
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
    function d(e, t) {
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
    function m(t) {
      (e(t),
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestSent(
          o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(t),
        ));
    }
    function p(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isAccepted,
        a = r === void 0 ? !0 : r;
      o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRequestAck(
        o("WAWebBotInteractionQPLContext").getBotInteractionQplRequestKey(e),
        { isAccepted: a },
      );
    }
    function _(e, t) {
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
    function f(e) {
      if (o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e)) {
        v(e, "rich_response_unparsed");
        return;
      }
      if (e.reportsRenderEnd) {
        y(e);
        return;
      }
      b(e, { reason: "render_end_not_reported" });
    }
    function g(e) {
      if (o("WAWebBotResponseQPLUtils").isTerminalUnparsedBotResponse(e)) {
        v(e, "rich_response_unparsed");
        return;
      }
      b(e, { isVisible: !1, reason: "message_not_rendered" });
    }
    function h(e, t) {
      o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplResponseReceived(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        { phase: t },
      );
    }
    function y(e) {
      var t = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        n = e.botEditType;
      if (!L(e, t, n)) {
        if (n == null) {
          o(
            "WAWebBotInteractionQPLLifecycle",
          ).markBotInteractionQplResponseReceived(t, { phase: n });
          return;
        }
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplResponsePoint(
          t,
          {
            getAnnotations: function (n) {
              return E(e, n);
            },
            phase: n,
          },
        );
      }
    }
    function C(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.responsePhase,
        a = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        i = r != null ? r : e.botEditType;
      L(e, a, i) ||
        o("WAWebBotInteractionQPLLifecycle").markBotInteractionQplRenderEnd(a, {
          responsePhase: i,
        });
    }
    function b(e, t) {
      var n = t.isVisible,
        r = n === void 0 ? !0 : n,
        a = t.reason,
        i = o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        l = e.botEditType;
      L(e, i, l) ||
        o(
          "WAWebBotInteractionQPLLifecycle",
        ).markBotInteractionQplRenderUnavailable(i, {
          getAnnotations: function (n) {
            return E(e, n);
          },
          isVisible: r,
          reason: a,
          responsePhase: l,
        });
    }
    function v(e, t) {
      var n = o(
        "WAWebBotInteractionQPLContext",
      ).getBotInteractionQplRequestKeyForResponse(e);
      (o(
        "WAWebBotInteractionQPLLifecycle",
      ).markBotInteractionQplResponseReceived(n, { phase: e.botEditType }),
        o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(n, {
          failReason: t,
          outcome: "parse_failure",
        }));
    }
    function S(e, t) {
      o("WAWebBotInteractionQPLLifecycle").failBotInteractionQpl(
        o(
          "WAWebBotInteractionQPLContext",
        ).getBotInteractionQplRequestKeyForResponse(e),
        { failReason: t, outcome: "render_failure" },
      );
    }
    function R(e, t) {
      return (
        o("WAWebBotUtils").isHatchBot(e) &&
        t != null &&
        o("WAWebUnifiedResponseUtils").isHatchProgressStatusOnly(t)
      );
    }
    function L(e, t, n) {
      return n == null ||
        !o("WAWebBotInteractionQPLResponsePhases").isStreamingResponsePhase(
          n,
        ) ||
        !R(e.id.remote, e.unifiedResponse)
        ? !1
        : (o(
            "WAWebBotInteractionQPLLifecycle",
          ).markBotInteractionQplProgressReceived(t),
          !0);
    }
    function E(e, t) {
      var n = {
          bool: { is_streaming: k(t) },
          int: { media_type: e.mediaType },
        },
        r = I(t, e.unifiedResponse);
      return (r.length > 0 && (n.int_array = { response_content_types: r }), n);
    }
    function k(e) {
      return (
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.FirstContentResponse ||
        e ===
          o("WAWebBotInteractionQPLResponsePhases")
            .BotInteractionQplResponsePoint.InnerResponse
      );
    }
    function I(e, t) {
      return t == null
        ? []
        : T(
              e,
              o(
                "WAWebBotUnifiedResponseGating",
              ).getAiRichResponseContentTypesLoggingMode(),
            )
          ? o("WAWebBotResponseQPLUtils").getResponseContentTypes(t)
          : [];
    }
    function T(e, t) {
      return t ===
        o("WAWebBotUnifiedResponseGating").AiRichResponseContentTypesLoggingMode
          .Off
        ? !1
        : t ===
            o("WAWebBotUnifiedResponseGating")
              .AiRichResponseContentTypesLoggingMode.TerminalReplies
          ? D(e)
          : t ===
              o("WAWebBotUnifiedResponseGating")
                .AiRichResponseContentTypesLoggingMode.FirstAndTerminalReplies
            ? e ===
                o("WAWebBotInteractionQPLResponsePhases")
                  .BotInteractionQplResponsePoint.FirstContentResponse || D(e)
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
    function D(e) {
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
      (l.markBotInteractionUploadStart = s),
      (l.markBotInteractionUploadEnd = u),
      (l.failBotInteractionUpload = c),
      (l.cancelBotInteractionUpload = d),
      (l.markBotInteractionRequestSent = m),
      (l.markBotInteractionRequestAck = p),
      (l.failBotInteractionRequest = _),
      (l.recordBotInteractionResponse = f),
      (l.recordUnrenderedBotInteractionResponse = g),
      (l.markBotInteractionResponseReceived = h),
      (l.markBotInteractionResponsePoint = y),
      (l.markBotInteractionRenderEnd = C),
      (l.markBotInteractionRenderUnavailable = b),
      (l.failBotInteractionResponseParse = v),
      (l.failBotInteractionResponseRender = S),
      (l.isBotInteractionResponseSuppressed = R));
  },
  98,
);
