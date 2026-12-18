__d(
  "WAWebForwardJourneyChannelContext",
  [
    "WALogger",
    "WAWebForwardJourneyPluginContextProviderRegistry",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return e == null
        ? null
        : c(function (n) {
            return n.captureSourceContext(e, t);
          });
    }
    function u(e, t) {
      return e == null || t == null
        ? null
        : c(function (n) {
            return n.captureSelectedPostIds(e, t);
          });
    }
    function c(t) {
      for (var n of r("WAWebForwardJourneyPluginContextProviderRegistry"))
        try {
          var a = t(n);
          if (a != null) return a;
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Forward journey context capture failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("forward-journey-snapshot-failure");
        }
      return null;
    }
    ((l.getForwardJourneyChannelContext = s),
      (l.getForwardJourneySelectedPostIds = u));
  },
  98,
);
