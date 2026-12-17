__d(
  "WAWebPrepareBotMetricsMetadata",
  [
    "WALogger",
    "WAWebBotLoggingUtils",
    "WAWebChatThreadLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = t.botMetricsMetadata;
      if ((n == null ? void 0 : n.hashedDestinationId) != null) return n;
      var a =
        n != null ? n : o("WAWebBotLoggingUtils").maybeGetBotMetricsMetadata(t);
      if (a == null) return a;
      try {
        var i = await o("WAWebChatThreadLogging").getMessageIDHMAC(
          a.destinationId,
        );
        return i != null
          ? babelHelpers.extends({}, a, { hashedDestinationId: i })
          : a;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot-metrics] destination ID hashing failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bot-metrics-destination-id-hash-failed"),
          a
        );
      }
    }
    l.prepareBotMetricsMetadata = s;
  },
  98,
);
