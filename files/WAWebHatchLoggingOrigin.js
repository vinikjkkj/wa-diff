__d(
  "WAWebHatchLoggingOrigin",
  ["WAWebBotJourneyLogger", "WAWebBotLoggingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n =
          e != null
            ? e
            : o("WAWebBotJourneyLogger").BotJourneyLogger.getEntryPoint();
      if (n != null) {
        var r = o(
          "WAWebBotLoggingUtils",
        ).getBotMetricsEntryPointFromBotEntryPoint(n);
        if (r != null)
          return (t = o(
            "WAWebBotLoggingUtils",
          ).getBotOriginFromBotMetricsEntryPoint(r)) != null
            ? t
            : void 0;
      }
    }
    l.getRawBotEntryPoint = e;
  },
  98,
);
