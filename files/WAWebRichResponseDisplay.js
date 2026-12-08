__d(
  "WAWebRichResponseDisplay",
  ["WAWebForwardedBotMessageUtils", "WAWebUnifiedResponseUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.forwardedBotInfo,
        n = e.t,
        r = e.unifiedResponse;
      if (t != null) {
        var a = o("WAWebForwardedBotMessageUtils").getForwardedBotDisplayMode(
          t.validationStatus,
        );
        if (a !== "normal") return { type: "forwarded_fallback", mode: a };
      }
      return r != null &&
        o("WAWebUnifiedResponseUtils").isUnifiedResponseVisible({
          unifiedResponse: r,
          t: n,
        }) &&
        o("WAWebUnifiedResponseUtils").hasEveryUnifiedViewModel(r)
        ? { type: "unified_response", unifiedResponse: r }
        : { type: "rich_response" };
    }
    l.getRichResponseDisplay = e;
  },
  98,
);
