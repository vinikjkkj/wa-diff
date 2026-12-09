__d(
  "WAWebContactsAndGroupsGroupsTableSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      s = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "groups",
        [
          "recent",
          "name",
          "nameDescending",
          "members",
          "membersAscending",
          "newest",
          "role",
          "roleAscending",
          "addedBy",
          "addedByDescending",
        ],
        "members",
      );
    ((l.groupsTableFilterSession = e), (l.groupsTableSortSession = s));
  },
  98,
);
