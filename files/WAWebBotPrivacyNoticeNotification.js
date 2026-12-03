__d(
  "WAWebBotPrivacyNoticeNotification",
  [
    "WAWebBotExposedName",
    "WAWebBotLearnMore.react",
    "WAWebBotLearnMoreUrl",
    "WAWebBotSupportGating",
    "WAWebChatCollection",
    "WAWebExternalLink.react",
    "WAWebGroupAgentSecurityDialog.react",
    "WAWebGroupAgentSecurityVariant",
    "WAWebResolveBotProfile",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      return function () {
        var r =
          e != null
            ? o(
                "WAWebGroupAgentSecurityVariant",
              ).getPrivacyNoticeSecurityVariant(
                e,
                o("WAWebChatCollection").ChatCollection.get(t),
              )
            : null;
        if (r != null) {
          o("WAWebGroupAgentSecurityDialog.react").openGroupAgentSecurityDialog(
            r,
          );
          return;
        }
        var a = o("WAWebResolveBotProfile").resolveBotSupportInput(t),
          i = o("WAWebBotLearnMoreUrl").getBotChannelLearnMoreUrl(a);
        if (i != null) {
          o("WAWebExternalLink.react").openExternalLink(i);
          return;
        }
        if (
          n === "bot_init" &&
          (o("WAWebBotExposedName").isBotProfileViewOnly(a) ||
            o("WAWebBotSupportGating").isThirdPartyAgent(a))
        ) {
          o("WAWebExternalLink.react").openExternalLink(
            o("WAWebBotLearnMoreUrl").getBotSupportLearnMoreUrl(a),
          );
          return;
        }
        o("WAWebBotLearnMore.react").openBotLearnMoreDialog(
          n === "bot_invoke_disclaimer",
        );
      };
    }
    l.getBotPrivacyNoticeClickHandler = e;
  },
  98,
);
