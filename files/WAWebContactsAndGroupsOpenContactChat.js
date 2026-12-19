__d(
  "WAWebContactsAndGroupsOpenContactChat",
  [
    "WAWebContactCollection",
    "WAWebContactsAndGroupsContactActions",
    "WAWebContactsAndGroupsInlineChat",
    "WAWebContactsAndGroupsNavigationAction",
    "WAWebFbtCommon",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o(
        "WAWebContactsAndGroupsInlineChat",
      ).opensChatsInContactsAndGroups()
        ? o("WAWebContactCollection").ContactCollection.get(e)
        : null;
      if (n == null) {
        o(
          "WAWebContactsAndGroupsContactActions",
        ).openContactChatFromContactsAndGroups(e);
        return;
      }
      o(
        "WAWebContactsAndGroupsNavigationAction",
      ).openContactChatInContactsAndGroups(n, t);
    }
    var s = {
      getAction: function (n) {
        return {
          actionText: r("WAWebFbtCommon")("Message"),
          onAction: function () {
            return e(n, "new_contact_saved");
          },
          testid: "contacts-and-groups-new-contact-saved-message",
        };
      },
      replaceKey: "contacts-and-groups-new-contact-saved",
    };
    ((l.openContactChatFromContactsAndGroupsPage = e),
      (l.NEW_CONTACT_SAVED_TOAST = s));
  },
  98,
);
