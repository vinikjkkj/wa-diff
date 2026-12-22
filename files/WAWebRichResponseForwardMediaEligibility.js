__d(
  "WAWebRichResponseForwardMediaEligibility",
  [
    "WAWebBotUtils",
    "WAWebMuseGroupRichResponseForward",
    "WAWebReuploadedMediaEntry",
    "WAWebRichResponseForwardText",
    "WAWebRichResponseForwardableMedia",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n = e.unifiedResponse;
      if (n == null) return { eligible: !1, reason: "no_media" };
      var r = e.isForwarded || e.forwardedAiBotMessageInfo != null,
        a = o(
          "WAWebRichResponseForwardableMedia",
        ).collectForwardableRichResponseMedia(n, { checkExpiry: !r });
      if (!a.ok && a.reason === "no_media")
        return { eligible: !1, reason: "no_media" };
      var i = s(e, n, r);
      if (i != null) return { eligible: !1, reason: i };
      if (!a.ok) return { eligible: !1, reason: a.reason };
      if (!r) return { eligible: !0, items: a.items, origin: "bot_original" };
      var l = o("WAWebReuploadedMediaEntry").bindReuploadedMedia(
        a.items,
        (t = e.unifiedResponseMutationMediaList) != null ? t : [],
      );
      return l.ok
        ? {
            eligible: !0,
            origin: "forwarder_reupload",
            reuploadedEntries: l.entries,
          }
        : { eligible: !1, reason: l.reason };
    }
    function s(e, t, n) {
      var r, o, a;
      if (u(e, t)) return "unsupported_source";
      if (!n) return null;
      var i =
        (r = e.forwardedAiBotMessageInfo) == null ? void 0 : r.validationStatus;
      return i === "failed" || i === "download_consent_accepted"
        ? "unverified_copy"
        : ((o =
              (a = e.unifiedResponseMutationMediaList) == null
                ? void 0
                : a.length) != null
              ? o
              : 0) > 0
          ? null
          : "no_stored_media";
    }
    function u(e, t) {
      var n,
        r = (n = e.forwardedAiBotMessageInfo) == null ? void 0 : n.botId;
      return (
        t.passthrough_payload != null ||
        o("WAWebRichResponseForwardText").isHatchRichResponse(e) ||
        (o("WAWebBotUtils").isHatchBot(e.id.remote) && !e.id.fromMe) ||
        (r != null && o("WAWebBotUtils").isHatchBot(r)) ||
        o("WAWebMuseGroupRichResponseForward").isMuseGroupAgentRichResponse(e)
      );
    }
    l.getRichResponseForwardMediaEligibility = e;
  },
  98,
);
