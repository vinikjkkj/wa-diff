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
        s(r)
        ? { type: "unified_response", unifiedResponse: r }
        : { type: "rich_response" };
    }
    function s(e) {
      var t;
      return []
        .concat(e.sections, (t = e.footer_sections) != null ? t : [])
        .every(function (e) {
          return e.view_model != null;
        });
    }
    l.getRichResponseDisplay = e;
  },
  98,
);
