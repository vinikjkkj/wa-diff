__d(
  "WAWebGroupAdminHubPeopleDisplayName",
  ["WAWebChatContactUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = s(e);
      return t == null
        ? e.formattedName
        : o("WAWebChatContactUtils").getFormattedNotifyName(t);
    }
    function s(e) {
      var t = e.formattedName,
        n = e.isMyContact,
        r = e.notifyName,
        o = e.usernameOrPhone;
      return !n && r != null && r !== "" && t === o ? r : null;
    }
    ((l.getPeopleDisplayName = e), (l.getShownNotifyName = s));
  },
  98,
);
