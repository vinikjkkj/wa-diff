__d(
  "WAWebMuseGroupAgentPresence",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotStaticProfiles",
    "WAWebBotUtils",
    "WAWebGroupAgentProfileRouting",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled() &&
        (e == null
          ? void 0
          : e.participants.some(function (e) {
              return s(e.id);
            })) === !0
      );
    }
    function s(e) {
      if (
        !o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e) ||
        o("WAWebBotStaticProfiles").isStaticProfile(e)
      )
        return !1;
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e);
      return (
        (t == null ? void 0 : t.lastFetchedTimeMs) == null ||
        o("WAWebGroupAgentProfileRouting").isMuseGroupAgentProfileProduct(
          e,
          o("WAWebBotProduct").botProductFromServerValue(t.product),
        )
      );
    }
    l.hasMuseGroupAgent = e;
  },
  98,
);
