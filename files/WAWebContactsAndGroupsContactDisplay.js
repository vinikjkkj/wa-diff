__d(
  "WAWebContactsAndGroupsContactDisplay",
  [
    "WAWebContactGetters",
    "WAWebContactsAndGroupsContactName",
    "WAWebFrontendContactGetters",
    "WAWebWamEnumOppositeVisibleIdentificationType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o(
          "WAWebContactsAndGroupsContactName",
        ).resolveContactsAndGroupsName({
          chatListName: o(
            "WAWebFrontendContactGetters",
          ).getFormattedUserAndType(e),
          isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(e),
          notifyName: o("WAWebContactGetters").getNotifyName(e),
        }),
        n = t[0];
      return s(
        o("WAWebFrontendContactGetters").getFormattedUsernameOrPhoneAndType(e),
        n,
      );
    }
    function s(e, t) {
      return e.type ===
        o("WAWebWamEnumOppositeVisibleIdentificationType")
          .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PLACEHOLDER ||
        e.displayName === t
        ? ""
        : e.displayName;
    }
    ((l.getContactsAndGroupsPhoneOrUsername = e),
      (l.getShownPhoneOrUsername = s));
  },
  98,
);
