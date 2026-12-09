__d(
  "WAWebContactsAndGroupsCommunitiesSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue("all"),
      s = "name",
      u = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "communities",
        [
          "name",
          "nameDescending",
          "recent",
          "recentAscending",
          "members",
          "membersAscending",
          "role",
          "roleAscending",
          "groupCount",
          "groupCountAscending",
        ],
        s,
      );
    ((l.communitiesFilterSession = e),
      (l.COMMUNITIES_DEFAULT_SORT = s),
      (l.communitiesSortSession = u));
  },
  98,
);
