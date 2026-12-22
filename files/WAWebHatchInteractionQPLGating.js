__d(
  "WAWebHatchInteractionQPLGating",
  ["WAWebABProps", "WAWebBotBaseGating", "WAWebBotUtils", "WAWebMeEpdCountry"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return (
        !o("WAWebBotBaseGating").isBotInteractionQplKilled() &&
        !o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown() &&
        o("WAWebABProps").getABPropConfigValue(
          "ai_muse_interaction_qpl_logging_enabled",
        )
      );
    }
    function s(t) {
      return o("WAWebBotUtils").isHatchBot(t) && e();
    }
    ((l.isHatchInteractionQplEnabled = e),
      (l.isHatchInteractionLoggingChat = s));
  },
  98,
);
