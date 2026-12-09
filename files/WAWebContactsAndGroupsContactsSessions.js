__d(
  "WAWebContactsAndGroupsContactsSessions",
  ["WAWebContactsAndGroupsSession", "WAWebContactsAndGroupsSortPrefs"],
  function (t, n, r, o, a, i, l) {
    var e = "recent",
      s = o(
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
        e,
      ),
      u = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue("all");
    ((l.CONTACTS_DEFAULT_SORT = e),
      (l.contactsSortSession = s),
      (l.contactsFilterSession = u));
  },
  98,
);
