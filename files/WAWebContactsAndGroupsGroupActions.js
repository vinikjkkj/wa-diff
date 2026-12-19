__d(
  "WAWebContactsAndGroupsGroupActions",
  [
    "WAWebChatGroupUtils",
    "WAWebCmd",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebFrontendChatGetters",
    "WAWebLeaveCommunityModalUtilsLoadable",
    "WAWebOpenLeaveAndReportGroupModalLoadable",
    "WAWebSetArchiveChatAction",
    "WAWebSpamConstants",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (o("WAWebFrontendChatGetters").getIsCommunity(e)) {
        (o("WAWebContactsAndGroupsNavigationAction").closeContactsAndGroups(),
          o("WAWebCmd").Cmd.openCommunityHome(e.id, void 0));
        return;
      }
      o("WAWebContactsAndGroupsNavigationAction").openChatFromContactsAndGroups(
        e,
      );
    }
    function s(t, n, r) {
      o("WAWebContactsAndGroupsInlineChat").opensChatsInContactsAndGroups()
        ? o("WAWebFrontendChatGetters").getIsCommunity(t)
          ? r == null
            ? o(
                "WAWebContactsAndGroupsNavigationAction",
              ).openGroupInfoInContactsAndGroups(t, "open_community")
            : e(t)
          : r != null
            ? r(t)
            : o(
                "WAWebContactsAndGroupsNavigationAction",
              ).openGroupChatInContactsAndGroups(t, n)
        : e(t);
    }
    function u(t, n) {
      o("WAWebContactsAndGroupsInlineChat").opensChatsInContactsAndGroups()
        ? o(
            "WAWebContactsAndGroupsNavigationAction",
          ).openGroupInfoInContactsAndGroups(t, n)
        : e(t);
    }
    function c(e) {
      o("WAWebCmd").Cmd.favoriteChat(
        e,
        !e.isFavorite,
        o("WAWebWamEnumFavoritesUpdateEntryPoint").FAVORITES_UPDATE_ENTRY_POINT
          .GROUP_INFO,
      );
    }
    function d(e) {
      o("WAWebSetArchiveChatAction").setArchive(e, !e.archive, !0);
    }
    function m(e) {
      var t;
      if (o("WAWebFrontendChatGetters").getIsCommunity(e)) {
        o("WAWebLeaveCommunityModalUtilsLoadable").openLeaveCommunityModal({
          chat: e,
        });
        return;
      }
      if (
        o("WAWebChatGroupUtils").shouldShowLeaveAndReportGroupModalForChat(e)
      ) {
        o(
          "WAWebOpenLeaveAndReportGroupModalLoadable",
        ).openLeaveAndReportGroupModal(
          e.id,
          o("WAWebSpamConstants").SpamFlow.GroupInfoLeaveReportUpsell,
        );
        return;
      }
      var n = (t = e.groupMetadata) == null ? void 0 : t.getParentGroupChat();
      if (
        n != null &&
        o("WAWebChatGroupUtils").isCommunityAnnouncementGroup(e)
      ) {
        o("WAWebLeaveCommunityModalUtilsLoadable").openLeaveCommunityModal({
          chat: n,
        });
        return;
      }
      o("WAWebCmd").Cmd.deleteOrExitChat(e);
    }
    ((l.openGroupFromContactsAndGroups = e),
      (l.openGroupInContactsAndGroups = s),
      (l.openCommunityInContactsAndGroups = u),
      (l.toggleGroupFavoriteFromContactsAndGroups = c),
      (l.toggleGroupArchiveFromContactsAndGroups = d),
      (l.exitGroupFromContactsAndGroups = m));
  },
  98,
);
