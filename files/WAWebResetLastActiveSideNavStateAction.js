__d(
  "WAWebResetLastActiveSideNavStateAction",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebChatGetters",
    "WAWebDrawerManager",
    "WAWebGroupType",
    "WAWebInsetPanesGatingUtils",
    "WAWebMidDrawerEmptyState.react",
    "WAWebNavBarTypes",
    "WAWebSideNavButtonsActivityModel",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = function () {
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? {
                descriptorType: "mid_drawer_empty_state",
                navBarItem: o("WAWebNavBarTypes").NavBarItems.Communities,
              }
            : s.jsx(o("WAWebMidDrawerEmptyState.react").MidDrawerEmptyState, {
                type: o("WAWebNavBarTypes").NavBarItems.Communities,
              }),
          babelHelpers.extends(
            { transition: "none" },
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        );
      },
      c = function () {
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? {
                descriptorType: "mid_drawer_empty_state",
                navBarItem: o("WAWebNavBarTypes").NavBarItems.Newsletters,
              }
            : s.jsx(o("WAWebMidDrawerEmptyState.react").MidDrawerEmptyState, {
                type: o("WAWebNavBarTypes").NavBarItems.Newsletters,
              }),
          babelHelpers.extends(
            { transition: "none" },
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        );
      };
    function d(e) {
      var t = o("WAWebSideNavButtonsActivityModel").getLastActiveButton();
      if (t != null)
        switch (t) {
          case o("WAWebNavBarTypes").NavBarItems.Chats:
          case o("WAWebNavBarTypes").NavBarItems.WorkDirectory:
            o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null);
            break;
          case o("WAWebNavBarTypes").NavBarItems.Newsletters:
            o("WAWebChatGetters").getIsNewsletter(e) &&
              (o("WAWebSideNavButtonsActivityModel").setLastActiveNewsletter(
                null,
              ),
              c());
            break;
          case o("WAWebNavBarTypes").NavBarItems.Communities:
            if (e.groupType != null)
              switch (e.groupType) {
                case o("WAWebGroupType").GroupType.COMMUNITY:
                case o("WAWebGroupType").GroupType.LINKED_SUBGROUP:
                case o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP:
                case o("WAWebGroupType").GroupType.LINKED_GENERAL_GROUP:
                  (o("WAWebSideNavButtonsActivityModel").setLastActiveCommunity(
                    null,
                  ),
                    u());
                  break;
                case o("WAWebGroupType").GroupType.DEFAULT:
                  o("WAWebSideNavButtonsActivityModel").setLastActiveChat(null);
                  break;
              }
            break;
          case o("WAWebNavBarTypes").NavBarItems.Archived:
          case o("WAWebNavBarTypes").NavBarItems.Beta:
          case o("WAWebNavBarTypes").NavBarItems.BizTools:
          case o("WAWebNavBarTypes").NavBarItems.AdCreation:
          case o("WAWebNavBarTypes").NavBarItems.BusinessBroadcast:
          case o("WAWebNavBarTypes").NavBarItems.Calls:
          case o("WAWebNavBarTypes").NavBarItems.Contacts:
          case o("WAWebNavBarTypes").NavBarItems.Orders:
          case o("WAWebNavBarTypes").NavBarItems.Labels:
          case o("WAWebNavBarTypes").NavBarItems.LockedChats:
          case o("WAWebNavBarTypes").NavBarItems.Starred:
          case o("WAWebNavBarTypes").NavBarItems.Settings:
          case o("WAWebNavBarTypes").NavBarItems.Profile:
          case o("WAWebNavBarTypes").NavBarItems.Status:
          case o("WAWebNavBarTypes").NavBarItems.MediaHub:
          case o("WAWebNavBarTypes").NavBarItems.MetaAI:
          case o("WAWebNavBarTypes").NavBarItems.MeTab:
          case o("WAWebNavBarTypes").NavBarItems.CustomerManager:
          case o("WAWebNavBarTypes").NavBarItems.OrgAdmin:
          case o("WAWebNavBarTypes").NavBarItems.ContactsAndGroups:
          case o("WAWebNavBarTypes").NavBarItems.Events:
            break;
        }
    }
    l.resetLastActiveSideNavStateForChat = d;
  },
  98,
);
