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
    var e = new Set(["GROUP_MUSE", "group_muse"]);
    function s(e) {
      return (
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled() &&
        (e == null
          ? void 0
          : e.participants.some(function (e) {
              return c(e.id) || d(e.id);
            })) === !0
      );
    }
    function u(e) {
      return (
        (c(e) || d(e)) &&
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled()
      );
    }
    function c(e) {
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
    function d(t) {
      var n;
      return e.has(
        (n = o("WAWebBotProfileCollection").BotProfileCollection.get(t)) == null
          ? void 0
          : n.product,
      );
    }
    ((l.hasMuseGroupAgent = s), (l.isMuseGroupAgent = u));
  },
  98,
);
