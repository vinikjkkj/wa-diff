__d(
  "WAWebNewsletterArchiveUtils",
  ["WAWebNewsletterGatingUtils", "WAWebUserPrefsMultiDevice"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        e.isNewsletter() &&
        !o("WAWebNewsletterGatingUtils").isChannelsInChatListEnabled()
      );
    }
    function s(e) {
      var t,
        n = o("WAWebUserPrefsMultiDevice").getUnarchiveChatsSetting();
      return e.isNewsletter() &&
        (t = o("WAWebUserPrefsMultiDevice").getUnarchiveChannelsSetting()) !=
          null
        ? t
        : n;
    }
    ((l.shouldKeepChannelArchivedUntilMigration = e),
      (l.getUnarchiveSettingForChat = s));
  },
  98,
);
