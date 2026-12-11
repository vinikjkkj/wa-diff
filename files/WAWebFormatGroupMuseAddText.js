__d(
  "WAWebFormatGroupMuseAddText",
  [
    "fbt",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebGroupAgentAddAttribution",
    "WAWebGroupMuseDisplayGating",
    "WAWebSystemMessagesUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.agentClickable,
        n = e.attribution,
        r = e.author,
        a = e.authorClickable,
        i = e.recipients;
      return u(i, n)
        ? r == null
          ? s._(/*BTDS*/ "", [s._param("agent_name", t)])
          : o("WAWebSystemMessagesUtils").isMe(r)
            ? s._(/*BTDS*/ "", [s._param("agent_name", t)])
            : a == null
              ? null
              : s._(/*BTDS*/ "", [
                  s._param("user_name", a),
                  s._param("agent_name", t),
                ])
        : null;
    }
    function u(e, t) {
      var n,
        r = e.length === 1 ? e[0] : null;
      return (
        r != null &&
        o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(r) &&
        o("WAWebBotGroupGatingUtils").isMuseGroupAgentRenderingEnabled() &&
        o("WAWebGroupMuseDisplayGating").isGroupMuseDisplayEnabled() &&
        (t ===
          o("WAWebGroupAgentAddAttribution").GroupAgentAddAttribution
            .GROUP_MUSE ||
          o("WAWebBotProduct").botProductFromServerValue(
            (n = o("WAWebBotProfileCollection").BotProfileCollection.get(r)) ==
              null
              ? void 0
              : n.product,
          ) === o("WAWebBotProduct").BotProduct.GROUP_MUSE)
      );
    }
    l.formatGroupMuseAddText = e;
  },
  226,
);
