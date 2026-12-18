__d(
  "WAWebHatchLoggingOrigin",
  [
    "WALogger",
    "WAWebBotJourneyLogger",
    "WAWebBotLoggingUtils",
    "WAWebBotUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      var t,
        n = e === void 0 ? {} : e,
        r = n.botEntryPointOverride,
        a = n.chat,
        i =
          r != null
            ? o(
                "WAWebBotLoggingUtils",
              ).getBotMetricsEntryPointFromBotEntryPoint(r)
            : o(
                "WAWebBotJourneyLogger",
              ).BotJourneyLogger.getBotMetricsEntryPoint(u(a));
      if (i != null)
        return (t = o(
          "WAWebBotLoggingUtils",
        ).getBotOriginFromBotMetricsEntryPoint(i)) != null
          ? t
          : void 0;
    }
    function u(t) {
      if (t == null) return o("WAWebBotUtils").HATCH_BOT_FBID_WID;
      var n = t.agentWid,
        r = t.chatId;
      return n == null || !r.isGroup()
        ? r
        : (o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[hatch-logging] group event uses the agent chat's entry point",
                ])),
            )
            .tags("bot-logging", "non-sad")
            .sendLogs("hatch-logging-group-uses-agent-chat", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }),
          n);
    }
    l.getRawBotEntryPoint = s;
  },
  98,
);
