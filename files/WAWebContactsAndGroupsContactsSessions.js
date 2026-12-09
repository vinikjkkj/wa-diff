__d(
  "WAWebContactsAndGroupsContactsSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebContactsAndGroupsSortPrefs",
      ).createContactsAndGroupsSortSession(
        "contacts",
        [
          "recent",
          "recentAscending",
          "nameAscending",
          "nameDescending",
          "groupsInCommon",
          "groupsInCommonAscending",
          "phone",
          "phoneDescending",
        ],
        "recent",
      ),
      s = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue("all");
    ((l.contactsSortSession = e), (l.contactsFilterSession = s));
  },
  98,
);
