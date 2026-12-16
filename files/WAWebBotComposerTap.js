__d(
  "WAWebBotComposerTap",
  ["WAWebBotJourneyLogger", "WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      (o("WAWebBotUtils").isMetaAiBot(e) || o("WAWebBotUtils").isHatchBot(e)) &&
        o("WAWebBotJourneyLogger").BotJourneyLogger.logComposerTap({
          chatId: e,
        });
    }
    l.logBotComposerTap = e;
  },
  98,
);
