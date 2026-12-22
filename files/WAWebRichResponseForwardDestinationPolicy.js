__d(
  "WAWebRichResponseForwardDestinationPolicy",
  [
    "WAWebBotBaseGating",
    "WAWebBotUtils",
    "WAWebGetPlainTextFromBotMsg",
    "WAWebRichResponseForwardMediaEligibility",
    "WAWebRichResponseQuoteMarkdown",
    "WAWebUnifiedResponseUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = /\n{3,}/g;
    function s(e, t) {
      var n = o(
        "WAWebRichResponseForwardMediaEligibility",
      ).getRichResponseForwardMediaEligibility(e);
      return !n.eligible && n.reason === "no_media"
        ? { action: "leaveUnchanged" }
        : !o("WAWebBotBaseGating").isRichResponseForwardMediaSendingEnabled() ||
            !o(
              "WAWebBotBaseGating",
            ).isRichResponseForwardMediaReceivingEnabled()
          ? o("WAWebUnifiedResponseUtils").unifiedResponseHasMediaContent(
              e.unifiedResponse,
            )
            ? { action: "refuse", reason: "media_sending_disabled" }
            : { action: "leaveUnchanged" }
          : n.eligible
            ? u(t)
              ? { action: "attachReuploadedMedia", media: n }
              : c(e)
            : { action: "refuse", reason: n.reason };
    }
    function u(e) {
      return (
        e.id.isRegularUser() ||
        e.id.isGroup() ||
        o("WAWebBotUtils").isHatchBot(e.id)
      );
    }
    function c(e) {
      var t,
        n = d(
          (t = o("WAWebGetPlainTextFromBotMsg").getPlainTextFromBotMsg(e, {
            includeBodyFallback: !1,
          })) != null
            ? t
            : "",
        );
      return n.trim() === ""
        ? { action: "refuse", reason: "no_text" }
        : { action: "downgradeToText", body: n };
    }
    function d(t) {
      var n = o("WAWebRichResponseQuoteMarkdown").stripServerFileImages(t);
      return n === t ? t : n.replace(e, "\n\n").trim();
    }
    l.getRichResponseForwardDestinationAction = s;
  },
  98,
);
