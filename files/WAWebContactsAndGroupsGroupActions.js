__d(
  "WAWebContactsAndGroupsGroupActions",
  [
    "WAWebChatGroupUtils",
    "WAWebCmd",
    "WAWebCommunityTransferOwnershipFlowLoadable.react",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebDrawerManager",
    "WAWebFrontendChatGetters",
    "WAWebKeyboardTabUtils",
    "WAWebLeaveCommunityModalUtilsLoadable",
    "WAWebOpenLeaveAndReportGroupModalLoadable",
    "WAWebSetArchiveChatAction",
    "WAWebSpamConstants",
    "WAWebWamEnumFavoritesUpdateEntryPoint",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      if (o("WAWebFrontendChatGetters").getIsCommunity(e)) {
        (o("WAWebContactsAndGroupsNavigationAction").closeContactsAndGroups(),
          o("WAWebCmd").Cmd.openCommunityHome(e.id, void 0));
        return;
      }
      o("WAWebContactsAndGroupsNavigationAction").openChatFromContactsAndGroups(
        e,
      );
    }
    function c(e, t, n) {
      o("WAWebContactsAndGroupsInlineChat").opensChatsInContactsAndGroups()
        ? o("WAWebFrontendChatGetters").getIsCommunity(e)
          ? n == null
            ? o(
                "WAWebContactsAndGroupsNavigationAction",
              ).openGroupInfoInContactsAndGroups(e, "open_community")
            : u(e)
          : n != null
            ? n(e)
            : o(
                "WAWebContactsAndGroupsNavigationAction",
              ).openGroupChatInContactsAndGroups(e, t)
        : u(e);
    }
    function d(e, t) {
      o("WAWebContactsAndGroupsInlineChat").opensChatsInContactsAndGroups()
        ? o(
            "WAWebContactsAndGroupsNavigationAction",
          ).openGroupInfoInContactsAndGroups(e, t)
        : u(e);
    }
    function m(e) {
      o("WAWebCmd").Cmd.favoriteChat(
        e,
        !e.isFavorite,
        o("WAWebWamEnumFavoritesUpdateEntryPoint").FAVORITES_UPDATE_ENTRY_POINT
          .GROUP_INFO,
      );
    }
    function p(e) {
      o("WAWebSetArchiveChatAction").setArchive(e, !e.archive, !0);
    }
    function _(e, t) {
      var n;
      if (
        (t === void 0 && (t = "row"),
        o("WAWebFrontendChatGetters").getIsCommunity(e))
      ) {
        o("WAWebLeaveCommunityModalUtilsLoadable").openLeaveCommunityModal({
          chat: e,
          onTransferOwnership: function () {
            return f(e);
          },
        });
        return;
      }
      if (
        o("WAWebChatGroupUtils").shouldShowLeaveAndReportGroupModalForChat(e)
      ) {
        o(
          "WAWebOpenLeaveAndReportGroupModalLoadable",
        ).openLeaveAndReportGroupModal(e.id, g(t));
        return;
      }
      var r = (n = e.groupMetadata) == null ? void 0 : n.getParentGroupChat();
      if (
        r != null &&
        o("WAWebChatGroupUtils").isCommunityAnnouncementGroup(e)
      ) {
        o("WAWebLeaveCommunityModalUtilsLoadable").openLeaveCommunityModal({
          chat: r,
          onTransferOwnership: function () {
            return f(r);
          },
        });
        return;
      }
      o("WAWebCmd").Cmd.deleteOrExitChat(e);
    }
    function f(e) {
      (o("WAWebContactsAndGroupsNavigationAction").closeContactsAndGroups(),
        o("WAWebDrawerManager").DrawerManager.openDrawerRight(
          s.jsx(r("WAWebCommunityTransferOwnershipFlowLoadable.react"), {
            onEnd: o("WAWebDrawerManager").closeDrawerRight,
            parentGroupChatId: e.id,
          }),
          {
            focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE,
            transition: "flow-transition-drawer-push",
          },
        ));
    }
    function g(e) {
      return e === "row"
        ? o("WAWebSpamConstants").SpamFlow.GroupChatlistLeaveReportUpsell
        : e === "groupInfo"
          ? o("WAWebSpamConstants").SpamFlow.GroupInfoLeaveReportUpsell
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.openGroupFromContactsAndGroups = u),
      (l.openGroupInContactsAndGroups = c),
      (l.openCommunityInContactsAndGroups = d),
      (l.toggleGroupFavoriteFromContactsAndGroups = m),
      (l.toggleGroupArchiveFromContactsAndGroups = p),
      (l.exitGroupFromContactsAndGroups = _));
  },
  98,
);
