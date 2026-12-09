__d(
  "WAWebFrontendWamBotProfile",
  ["WAWebBotProduct", "WAWebBotProfileCollection"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return t == null
        ? null
        : {
            isMetaCreated: t.isMetaCreated,
            product: o("WAWebBotProduct").botProductFromServerValue(t.product),
          };
    }
    l.getFrontendWamBotProfile = e;
  },
  98,
);
