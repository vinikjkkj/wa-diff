__d(
  "WAWebAiResponseUserJourneyIdentity",
  [
    "WALogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebBotUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n) {
      var a = o(
        "WAWebAiResponseUserJourneyMsgUtils",
      ).isEligibleBotResponseForJourneyLogging(t)
        ? o("WAWebAiResponseUserJourneyMsgUtils").getRespondingBotWid(t)
        : null;
      if (a == null || o("WAWebBotUtils").isHatchBot(a)) return null;
      try {
        var i = await n(t.id.remote),
          l = await u(a, function (e) {
            return e === t.id.remote ? i : n(e);
          });
        return l ? { chatType: i } : null;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[ai response user journey] failed to classify bot identity",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("ai-response-user-journey-identity-lookup-failed"),
          null
        );
      }
    }
    async function u(e, t) {
      if (o("WAWebBotUtils").isMetaAiBot(e)) return !0;
      var n = await t(e);
      return n === "META_AI_THREAD";
    }
    l.classifyBotResponseForJourneyLogging = s;
  },
  98,
);
