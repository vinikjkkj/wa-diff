__d(
  "WAWebContactsAndGroupsCommunitiesSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue("all"),
      s = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "communities",
        [
          "name",
          "nameDescending",
          "recent",
          "members",
          "membersAscending",
          "role",
          "roleAscending",
          "groupCount",
          "groupCountAscending",
        ],
        "name",
      );
    ((l.communitiesFilterSession = e), (l.communitiesSortSession = s));
  },
  98,
);
