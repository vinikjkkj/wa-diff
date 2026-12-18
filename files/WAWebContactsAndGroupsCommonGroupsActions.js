__d(
  "WAWebContactsAndGroupsCommonGroupsActions",
  [
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebContactsAndGroupsRowLogging",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return {
        onOpenGroup: function (r) {
          (o("WAWebContactsAndGroupsRowLogging").logPeopleCommonGroupOpen(e),
            t != null
              ? t(r)
              : o(
                  "WAWebContactsAndGroupsNavigationAction",
                ).openChatFromContactsAndGroups(r));
        },
        onShow: function () {
          return o("WAWebContactsAndGroupsRowLogging").logPeopleRowAction(
            e,
            "groups_in_common",
          );
        },
      };
    }
    l.getCommonGroupsActions = e;
  },
  98,
);
