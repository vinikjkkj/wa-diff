__d(
  "WAWebGroupMuseAgent",
  ["WAWebBotProduct", "WAWebBotProfileCollection", "WAWebBotStaticProfiles"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (
        e.isFbidBot() &&
        !o("WAWebBotStaticProfiles").isStaticProfile(e) &&
        o("WAWebBotProduct").botProductFromServerValue(
          (t = o("WAWebBotProfileCollection").BotProfileCollection.get(e)) ==
            null
            ? void 0
            : t.product,
        ) === o("WAWebBotProduct").BotProduct.GROUP_MUSE
      );
    }
    function s(e) {
      var t;
      return (
        !o("WAWebBotStaticProfiles").isBotSupportClassifiable(e) ||
        o("WAWebBotStaticProfiles").isStaticProfile(e) ||
        o("WAWebBotProduct").botProductFromServerValue(
          (t = o("WAWebBotProfileCollection").BotProfileCollection.get(e)) ==
            null
            ? void 0
            : t.product,
        ) != null
      );
    }
    ((l.isShownGroupMuseAgent = e), (l.hasKnownAgentProduct = s));
  },
  98,
);
