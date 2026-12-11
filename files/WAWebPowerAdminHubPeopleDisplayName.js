__d(
  "WAWebPowerAdminHubPeopleDisplayName",
  [
    "WAWebChatContactUtils",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebWamEnumOppositeVisibleIdentificationType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n;
      t === void 0 && (t = "showMarker");
      var r = (n = u(e)) != null ? n : c(e);
      return r == null
        ? e.formattedName
        : t === "omitMarker"
          ? r
          : o("WAWebChatContactUtils").getFormattedNotifyName(r);
    }
    function s(t) {
      var n = o("WAWebContactCollection").ContactCollection.get(t);
      if (n == null) return "";
      var r = o("WAWebFrontendContactGetters").getFormattedNameAndType(n);
      return e({
        formattedName: r.displayName,
        formattedNameType: r.type,
        isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(n),
        notifyName: o("WAWebContactGetters").getNotifyName(n),
        usernameOrPhone: o(
          "WAWebFrontendContactGetters",
        ).getFormattedUsernameOrPhone(n),
      });
    }
    function u(e) {
      var t = e.formattedName,
        n = e.isMyContact,
        r = e.notifyName,
        o = e.usernameOrPhone;
      return !n && r != null && r !== "" && t === o ? r : null;
    }
    function c(e) {
      var t = e.formattedName,
        n = e.formattedNameType,
        r = e.isMyContact;
      return !r &&
        t !== "" &&
        n ===
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PUSHNAME
        ? t
        : null;
    }
    ((l.getPeopleDisplayName = e),
      (l.getContactPeopleDisplayName = s),
      (l.getShownNotifyName = u));
  },
  98,
);
