__d(
  "WAWebPrepareBotMetricsMetadata",
  [
    "WALogger",
    "WAWebBotLoggingUtils",
    "WAWebBotRequestMetadataSources",
    "WAWebChatThreadLogging",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = t.botMetricsMetadata,
        a =
          n != null
            ? { metadata: n, source: "provided" }
            : o("WAWebBotLoggingUtils").resolveBotMetricsMetadata(t),
        i = a.metadata,
        l = a.source;
      if (
        (o("WAWebBotRequestMetadataSources").recordBotRequestMetadataSources(
          t,
          { entryPointSource: l },
        ),
        (n == null ? void 0 : n.hashedDestinationId) != null)
      )
        return n;
      if (i == null) return i;
      try {
        var s = await o("WAWebChatThreadLogging").getMessageIDHMAC(
          i.destinationId,
        );
        return s != null
          ? babelHelpers.extends({}, i, { hashedDestinationId: s })
          : i;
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
          i
        );
      }
    }
    l.prepareBotMetricsMetadata = s;
  },
  98,
);
