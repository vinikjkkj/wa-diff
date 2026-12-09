__d(
  "WAWebWamBotProfile",
  [
    "WALogger",
    "WAWebBotProduct",
    "WAWebBotUtils",
    "WAWebCoexV2BotWid",
    "WAWebSchemaBotProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      if (
        !t.isFbidBot() ||
        o("WAWebBotUtils").isAnyMetaAiBot(t) ||
        t.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID)
      )
        return null;
      try {
        var n = await o("WAWebSchemaBotProfile")
          .getBotProfileTable()
          .get(t.toString());
        return n == null
          ? null
          : {
              isMetaCreated: n.isMetaCreated,
              product: o("WAWebBotProduct").botProductFromServerValue(
                n.product,
              ),
            };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "wam bot type: bot profile read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("wam-bot-profile-read-failed"),
          null
        );
      }
    }
    l.getWamBotProfile = s;
  },
  98,
);
