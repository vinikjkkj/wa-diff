__d(
  "WAWebIsAiRichResponseForwardable",
  [
    "JSResourceForInteraction",
    "WAWebBotBaseGating",
    "WAWebBotTypes",
    "WAWebBotUnifiedResponseGating",
    "WAWebFrontendMsgGetters",
    "WAWebHatchJarvisPayload",
    "WAWebIsAccountBoundAiRichResponse",
    "WAWebRichResponse.flow",
    "WAWebUnifiedResponseUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebHatchJarvisForwardSendPolicy",
      ).__setRef("WAWebIsAiRichResponseForwardable"),
      s = r("JSResourceForInteraction")(
        "WAWebRichResponseForwardMediaEligibility",
      ).__setRef("WAWebIsAiRichResponseForwardable");
    function u(e) {
      var t = o("WAWebFrontendMsgGetters").getAsRichResponse(e);
      if (
        t == null ||
        e.botEditType === o("WAWebBotTypes").BotMsgEditType.FIRST ||
        e.botEditType === o("WAWebBotTypes").BotMsgEditType.INNER ||
        !o(
          "WAWebBotUnifiedResponseGating",
        ).isAiRichResponseForwardingSenderEnabled(e.t) ||
        o("WAWebIsAccountBoundAiRichResponse").isAccountBoundAiRichResponse(
          e,
        ) ||
        c(e, t.unifiedResponse) ||
        o("WAWebUnifiedResponseUtils").isQuotaUpsellResponse(t.unifiedResponse)
      )
        return !1;
      if (o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible(e)) return !0;
      var n = t.richResponse.fragments;
      return (
        n.length > 0 &&
        n.every(function (e) {
          return (
            e.type ===
              o("WAWebRichResponse.flow").RichResponseFragmentType.Text ||
            e.type ===
              o("WAWebRichResponse.flow").RichResponseFragmentType.Table
          );
        })
      );
    }
    function c(e, t) {
      return (
        d(e, t) ||
        (o("WAWebHatchJarvisPayload").hatchJarvisPayloadMayCarryMedia(t) &&
          !p(e))
      );
    }
    function d(e, t) {
      var n = s.getModuleIfRequired();
      if (n == null) return m(t);
      var r = n.getRichResponseForwardMediaEligibility(e);
      if (!r.eligible && r.reason === "no_media") return !1;
      var a = o("WAWebUnifiedResponseUtils").unifiedResponseHasMediaContent(t);
      return ((typeof r == "object" && r !== null) || typeof r == "function") &&
        r.eligible === !0
        ? a && !o("WAWebBotBaseGating").isRichResponseForwardMediaEnabled()
        : ((typeof r == "object" && r !== null) || typeof r == "function") &&
            r.eligible === !1 &&
            r.reason === "unsupported_source"
          ? a
          : ((typeof r == "object" && r !== null) || typeof r == "function") &&
              r.eligible === !1
            ? a || o("WAWebBotBaseGating").isRichResponseForwardMediaEnabled()
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    r,
                );
              })();
    }
    function m(e) {
      return (
        o("WAWebUnifiedResponseUtils").unifiedResponseHasAnyMedia(e) &&
        (o("WAWebUnifiedResponseUtils").unifiedResponseHasMediaContent(e) ||
          o("WAWebBotBaseGating").isRichResponseForwardMediaEnabled())
      );
    }
    function p(t) {
      var n = e.getModuleIfRequired();
      return (
        (n == null ? void 0 : n.inspectHatchJarvisForwardability(t).ok) === !0
      );
    }
    l.isAiRichResponseForwardable = u;
  },
  98,
);
