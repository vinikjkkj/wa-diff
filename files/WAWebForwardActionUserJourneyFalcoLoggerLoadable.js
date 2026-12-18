__d(
  "WAWebForwardActionUserJourneyFalcoLoggerLoadable",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebUnifiedSession",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("JSResourceForInteraction")(
        "WAWebForwardActionUserJourneyFalcoLogger",
      ).__setRef("WAWebForwardActionUserJourneyFalcoLoggerLoadable");
    function c(e) {
      return (
        e &&
        o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId() != null
      );
    }
    function d() {
      try {
        return o("WAWebABProps").getABPropConfigValue(
          "forward_user_journey_falco_enabled",
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Forward journey transport gate failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("forward-journey-native-falco-gate-failure"),
          !1
        );
      }
    }
    async function m(e) {
      try {
        var t = await u.load();
        await t.logForwardActionUserJourneyFalcoEvent(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "Forward journey native Falco logger load failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("forward-journey-native-falco-load-failure");
      }
    }
    ((l.isForwardJourneyEligible = c),
      (l.getForwardJourneyNativeSink = d),
      (l.logForwardActionUserJourneyFalcoEvent = m));
  },
  98,
);
