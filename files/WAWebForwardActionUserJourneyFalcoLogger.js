__d(
  "WAWebForwardActionUserJourneyFalcoLogger",
  [
    "WALogger",
    "WAWebCanonicalUtils",
    "WAWebForwardActionUserJourneyFalcoPayloadFactory",
    "WAWebNativeFalcoLogger",
    "WamForwardActionUserJourneyFalcoFalcoEvent",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      if (
        !(
          !r("justknobx")._("1600") ||
          !o("WAWebCanonicalUtils").isCanonicalPresent()
        )
      )
        try {
          await o("WAWebNativeFalcoLogger").logNativeFalcoEvent(
            r("WamForwardActionUserJourneyFalcoFalcoEvent"),
            function () {
              return o(
                "WAWebForwardActionUserJourneyFalcoPayloadFactory",
              ).createForwardActionUserJourneyFalcoPayload(t);
            },
            "forward-journey-native-falco",
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Forward journey native Falco logging failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("forward-journey-native-falco-log-failure");
        }
    }
    l.logForwardActionUserJourneyFalcoEvent = s;
  },
  98,
);
