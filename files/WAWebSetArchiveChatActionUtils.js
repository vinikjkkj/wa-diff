__d(
  "WAWebSetArchiveChatActionUtils",
  ["WAWebNewsletterGatingUtils", "WAWebSettingsGetters", "WAWebSettingsModel"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return !(
        e.id.isNewsletter() &&
        !e.archive &&
        o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled()
      );
    }
    function s(e, t) {
      return (
        t ||
        !e.id.isNewsletter() ||
        !o("WAWebNewsletterGatingUtils").isChannelsFolderModeEnabled()
      );
    }
    function u(e) {
      return !c(e);
    }
    function c(e) {
      if (!e.isNewsletter())
        return o("WAWebSettingsGetters").getShowArchiveV2(
          r("WAWebSettingsModel"),
        );
      if (!o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled())
        return !0;
      var t = o("WAWebSettingsGetters").getArchive(r("WAWebSettingsModel")),
        n = t.classic,
        a = t.enabled,
        i = t.unarchiveChannels;
      return a && !(i != null ? i : n);
    }
    ((l.canArchiveChat = e),
      (l.canUndoArchiveAction = s),
      (l.shouldUnarchiveChat = u));
  },
  98,
);
