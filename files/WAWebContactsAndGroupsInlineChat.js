__d(
  "WAWebContactsAndGroupsInlineChat",
  ["WAWebContactsAndGroupsGatingUtils", "WAWebContactsAndGroupsLastSeen"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebContactsAndGroupsGatingUtils").isPeopleInlineChatEnabled() &&
        o("WAWebContactsAndGroupsLastSeen").isContactsAndGroupsOpen()
      );
    }
    l.opensChatsInContactsAndGroups = e;
  },
  98,
);
