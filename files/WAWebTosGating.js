__d(
  "WAWebTosGating",
  [
    "WAWebABPropsInternalNumber",
    "WAWebBotGating",
    "WAWebBotTos",
    "WAWebBotTosIds",
    "WAWebBotUtils",
    "WAWebHandleMsgTypes",
    "WAWebPDFNCommonUtils",
    "WAWebTos",
    "WAWebTosGatingUtils",
    "cr:34786",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (e = n("cr:34786")) != null ? e : null,
      d =
        (s = c == null ? void 0 : c.shouldBlockByTosWhileBatching(p)) != null
          ? s
          : p,
      m =
        (u = c == null ? void 0 : c.shouldBlockByBotTosWhileBatching(_)) != null
          ? u
          : _;
    function p(e) {
      if (o("WAWebTosGatingUtils").tos3GatingEnabled()) {
        var t;
        if (
          o("WAWebTos").TosManager.getState(o("WAWebTos").TOS_3_ID) ===
            "NOT_ACCEPTED" &&
          ((t = e.privacyMode) == null ? void 0 : t.hostStorage) ===
            o("WAWebHandleMsgTypes").HostStorageEnumType.Facebook &&
          !o("WAWebABPropsInternalNumber").getFbBrandedNumber(e.id.user)
        )
          return !0;
      }
      return !1;
    }
    function _(e) {
      if (
        (!e.id.isBot() && r("gkx")("20365")) ||
        o("WAWebBotTos").hasAcceptedNonBlockingBotTos() ||
        o("WAWebPDFNCommonUtils").hasAcceptedTos(
          String(o("WAWebBotGating").getMasterBotNoticeId()),
        )
      )
        return !1;
      var t = o("WAWebBotTosIds").getBusinessAssistantLegacyNoticeId();
      return (t != null &&
        o("WAWebPDFNCommonUtils").hasAcceptedTos(String(t))) ||
        o("WAWebBotUtils").isBotChannelFBID(e.id)
        ? !1
        : !!(
            e.id.isPnBot() &&
            !o("WAWebBotTos").hasSeenAgentTos() &&
            !o("WAWebBotTos").hasSeenShortcutTos() &&
            !o("WAWebBotTos").hasSeenInvokeTos()
          );
    }
    ((l.shouldBlockByTos = d), (l.shouldBlockByBotTos = m));
  },
  98,
);
