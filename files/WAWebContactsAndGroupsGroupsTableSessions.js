__d(
  "WAWebContactsAndGroupsGroupsTableSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      s = "members",
      u = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "groups",
        [
          "recent",
          "recentAscending",
          "name",
          "nameDescending",
          "members",
          "membersAscending",
          "newest",
          "newestAscending",
          "role",
          "roleAscending",
          "addedBy",
          "addedByDescending",
        ],
        s,
      );
    ((l.groupsTableFilterSession = e),
      (l.GROUPS_TABLE_DEFAULT_SORT = s),
      (l.groupsTableSortSession = u));
  },
  98,
);
