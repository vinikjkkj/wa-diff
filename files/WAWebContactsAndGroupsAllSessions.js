__d(
  "WAWebContactsAndGroupsAllSessions",
  ["WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = "recent",
      s = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "all",
        [
          "recent",
          "recentAscending",
          "name",
          "nameDescending",
          "groupsInCommon",
          "groupsInCommonAscending",
          "details",
          "detailsDescending",
        ],
        e,
      );
    ((l.ALL_DEFAULT_SORT = e), (l.allSortSession = s));
  },
  98,
);
