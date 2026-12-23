__d(
  "WAWebGlobalSearchChatOrder",
  [
    "WAWebContactGetters",
    "WAWebGlobalSearchPeopleOrder",
    "WAWebSuggestibleContact",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t;
      if (
        !e.id.isRegularUser() ||
        e.isLocked ||
        e.archive ||
        ((t = e.pin) != null ? t : 0) > 0
      )
        return null;
      var n = e.contact;
      return o("WAWebContactGetters").getIsWAContact(n) &&
        n.isActive() &&
        o("WAWebSuggestibleContact").isSuggestibleContact(n)
        ? e.accountLid
        : null;
    }
    function s(t, n, r) {
      var a = o("WAWebGlobalSearchPeopleOrder").orderPrefixMatches(
          t,
          n,
          r,
          function (e) {
            var t = e.chat;
            return t.id.isRegularUser() ? t.contact.name : null;
          },
          function (t) {
            var n = t.chat;
            return e(n);
          },
        ),
        i = a.ordered;
      return i != null ? i : t;
    }
    l.orderChats = s;
  },
  98,
);
