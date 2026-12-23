__d(
  "WAWebNewsletterMessageInsightsEligibility",
  [
    "WAWebFrontendMsgGetters",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterCommonGatingUtils",
    "WAWebNewsletterDBUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t, n;
      return (
        s(e) &&
        ((t =
          (n = o("WAWebFrontendMsgGetters").getChat(e).newsletterMetadata) ==
          null
            ? void 0
            : n.iAmAdminOrOwner()) != null
          ? t
          : !1) &&
        o(
          "WAWebNewsletterCommonGatingUtils",
        ).isNewsletterMessageInsightsEnabled()
      );
    }
    function s(e) {
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
        !o("WAWebMsgGetters").getIsNewsletterStatus(e) &&
        !o("WAWebMsgGetters").getIsNotification(e) &&
        !o("WAWebMsgGetters").getIsViewOnce(e) &&
        !o("WAWebMsgGetters").getIsViewOncePlaceholder(e) &&
        e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        u(e.serverId)
      );
    }
    function u(e) {
      return (
        e != null &&
        e < o("WAWebNewsletterDBUtils").TEMPORARY_SERVER_ID_LOWER_BOUND
      );
    }
    l.canOpenNewsletterMessageInsights = e;
  },
  98,
);
