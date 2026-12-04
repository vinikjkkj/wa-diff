__d(
  "WAWebGroupInfoSectionAgents",
  [
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotProfileCollection",
    "WAWebBotUtils",
    "WAWebContactComparator",
    "WAWebFrontendContactGetters",
    "WAWebGroupAgentParticipant",
    "WAWebGroupAgentProfileRouting",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (!o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled())
        return !1;
      var t = o("WAWebBotProfileCollection").BotProfileCollection.get(e.id),
        n = o("WAWebBotProduct").botProductFromServerValue(
          t == null ? void 0 : t.product,
        );
      return (
        (t == null ? void 0 : t.lastFetchedTimeMs) != null &&
        n != null &&
        o("WAWebGroupAgentProfileRouting").isMuseGroupAgentProfileProduct(
          e.id,
          n,
        )
      );
    }
    function s(e) {
      return (
        o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(e.id) ||
        o("WAWebGroupAgentParticipant").isStandardBotProfileGroupAgent(e.id)
      );
    }
    function u(e, t) {
      return o("WAWebContactComparator")
        .getCollator()
        .compare(
          o("WAWebFrontendContactGetters").getFormattedName(e.contact),
          o("WAWebFrontendContactGetters").getFormattedName(t.contact),
        );
    }
    function c(e) {
      var t = function (n) {
          return e.filter(function (e) {
            return m(e) === n;
          });
        },
        n = t("muse").sort(u),
        r = t("other").sort(u);
      return n.length === 0 &&
        r.every(function (e) {
          var t = e.id;
          return o("WAWebBotUtils").isWidTeeGroupMetaBotFbidWid(t);
        })
        ? []
        : [].concat(t("meta_ai"), n, r);
    }
    function d(e) {
      var t = e.iAmMember();
      return c(
        e.toArray().filter(function (e) {
          return t || e.isAdmin;
        }),
      ).length;
    }
    function m(t) {
      return o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(t.id)
        ? "meta_ai"
        : e(t)
          ? "muse"
          : s(t)
            ? "other"
            : null;
    }
    ((l.isMuseAgentParticipant = e),
      (l.isOtherAgentParticipant = s),
      (l.compareAgentNames = u),
      (l.groupInfoSectionAgents = c),
      (l.groupInfoSectionAgentCount = d));
  },
  98,
);
