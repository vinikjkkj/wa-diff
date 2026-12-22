__d(
  "WAWebE2EProtoParserForCtwaContext",
  [
    "WAWebCTWAGatingUtils",
    "WAWebCtwaAGMUtils",
    "WAWebE2EProtoParserApi",
    "WAWebInlineThumbnailValidation",
    "WAWebLinkify",
    "isEmptyObject",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = {},
        a = t.alwaysShowAdAttribution,
        i = t.conversionData,
        l = t.conversionDelaySeconds,
        s = t.conversionSource,
        u = t.ctwaPayload,
        c = t.ctwaSignals;
      (a != null && (n.alwaysShowAdAttribution = a),
        s != null && (n.conversionSource = s),
        l != null && (n.conversionDelaySeconds = l),
        c != null && u != null
          ? (n.conversionData = u)
          : i != null && (n.conversionData = i),
        c != null && (n.ctwaSignals = c));
      var d = t.externalAdReply;
      if (d != null) {
        ((n.sourceUrl = d.sourceUrl),
          (n.description = d.body),
          (n.title = d.title));
        var m = o("WAWebInlineThumbnailValidation").screenInlineThumbnail(
          d.thumbnail,
        );
        (m != null &&
          (n.thumbnail = o("WAWebE2EProtoParserApi").decodeBytes(m)),
          (n.thumbnailUrl = d.thumbnailUrl),
          (n.mediaType = d.mediaType),
          (n.mediaUrl = d.mediaUrl));
        var p = o("WAWebLinkify").findLink({
          httpOnly: !1,
          sender: e.from,
          text: d.sourceUrl || "",
        });
        (p != null &&
          p.suspiciousCharacters != null &&
          p.suspiciousCharacters.size != null &&
          (n.isSuspiciousLink = p.suspiciousCharacters.size > 0),
          d.adContextPreviewDismissed != null &&
            o("WAWebCTWAGatingUtils").isHideAdContextIfSoftDismissed() &&
            (n.adContextPreviewDismissed = d.adContextPreviewDismissed),
          d.sourceApp != null && (n.sourceApp = d.sourceApp));
        var _ = o("WAWebCtwaAGMUtils").isWamoAGMIntegrationEnabled(d.sourceApp);
        _ &&
          (d.greetingMessageBody != null &&
            (n.greetingMessageBody = d.greetingMessageBody),
          d.automatedGreetingMessageShown != null &&
            (n.automatedGreetingMessageShown = d.automatedGreetingMessageShown),
          d.ctaPayload != null && (n.ctaPayload = d.ctaPayload),
          d.sourceId != null && (n.sourceId = d.sourceId),
          d.originalImageUrl != null &&
            (n.originalImageUrl = d.originalImageUrl));
      }
      r("isEmptyObject")(n) || (e.ctwaContext = n);
    }
    l.parseCtwaContextProto = e;
  },
  98,
);
