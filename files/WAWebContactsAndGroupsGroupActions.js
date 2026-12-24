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
    "WAWebOpenLastActiveChatAction",
    "WAWebOpenLeaveAndReportGroupModalLoadable",
    "WAWebSetArchiveChatAction",
    "WAWebSideNavButtonsActivityModel",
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
            return void f(e);
          },
        });
        return;
      }
      if (
        o("WAWebChatGroupUtils").shouldShowLeaveAndReportGroupModalForChat(e)
      ) {
        o(
          "WAWebOpenLeaveAndReportGroupModalLoadable",
        ).openLeaveAndReportGroupModal(e.id, h(t));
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
            return void f(r);
          },
        });
        return;
      }
      o("WAWebCmd").Cmd.deleteOrExitChat(e);
    }
    async function f(e) {
      var t = o("WAWebSideNavButtonsActivityModel").getLastActiveChat();
      (o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null),
        o("WAWebContactsAndGroupsNavigationAction").closeContactsAndGroups(),
        o("WAWebSideNavButtonsActivityModel").setLastActiveChat(t),
        !(await g()) &&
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
    async function g() {
      var e,
        t = !1,
        n = function () {
          t = !0;
        };
      return (
        (e = o("WAWebCmd")).Cmd.on("close_active_chat", n),
        e.Cmd.on("set_active_nav_bar", n),
        await o("WAWebOpenLastActiveChatAction")
          .openLastActiveChatIfNotLocked()
          .catch(function () {
            return !1;
          }),
        e.Cmd.off("close_active_chat", n),
        e.Cmd.off("set_active_nav_bar", n),
        t
      );
    }
    function h(e) {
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
