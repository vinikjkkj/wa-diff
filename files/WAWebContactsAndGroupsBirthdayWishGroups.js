__d(
  "WAWebContactsAndGroupsBirthdayWishGroups",
  [
    "WAWebChatGroupUtils",
    "WAWebContactsAndGroupsMyGroups",
    "WAWebServerPropConstants",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.filter(function (e) {
        return (
          o("WAWebContactsAndGroupsMyGroups").isMyGroup(e) &&
          o("WAWebChatGroupUtils").canSendToGroup(e)
        );
      });
    }
    function s(e) {
      return e.slice(0, o("WAWebServerPropConstants").MULTICAST_LIMIT_GLOBAL);
    }
    ((l.MAX_BIRTHDAY_WISH_GROUPS = o(
      "WAWebServerPropConstants",
    ).MULTICAST_LIMIT_GLOBAL),
      (l.getBirthdayWishGroups = e),
      (l.getDefaultBirthdayWishGroups = s));
  },
  98,
);
