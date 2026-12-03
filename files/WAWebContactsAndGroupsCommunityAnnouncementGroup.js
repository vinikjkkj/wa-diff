__d(
  "WAWebContactsAndGroupsCommunityAnnouncementGroup",
  ["WAWebCommunityAnnouncementGroupUtils", "WAWebGetMaybeChatById"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o(
          "WAWebCommunityAnnouncementGroupUtils",
        ).getCommunityAnnouncementGroupMetadata(e),
        n =
          t != null ? o("WAWebGetMaybeChatById").getMaybeChatById(t.id) : null;
      return t != null && n != null ? { chat: n, groupMetadata: t } : null;
    }
    l.getCommunityAnnouncementGroupChat = e;
  },
  98,
);
