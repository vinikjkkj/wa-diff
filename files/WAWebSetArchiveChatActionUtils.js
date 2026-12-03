__d(
  "WAWebSetArchiveChatActionUtils",
  ["WAWebNewsletterGatingUtils", "WAWebSettingsGetters", "WAWebSettingsModel"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return !s(e);
    }
    function s(e) {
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
    l.shouldUnarchiveChat = e;
  },
  98,
);
