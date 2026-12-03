__d(
  "WAWebJoinGroupContextTrustSignals",
  [
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "countWhere",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.owner;
      if (t == null) return null;
      var n = o(
          "WAWebFrontendContactGetters",
        ).getFormattedUsernameOrPhoneAndType(
          o("WAWebContactCollection").ContactCollection.gadd(t),
        ),
        r = n.displayName,
        a = n.type,
        i =
          a ===
            o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.USERNAME ||
          a ===
            o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER ||
          a ===
            o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER;
      return i && r !== "" ? r : null;
    }
    function s(e) {
      return r("countWhere")(e.participants.toArray(), function (e) {
        var t = o("WAWebContactCollection").ContactCollection.get(e.id);
        return t != null && o("WAWebFrontendContactGetters").getIsMyContact(t);
      });
    }
    ((l.getJoinGroupContextCreatorName = e),
      (l.getJoinGroupContextContactsCount = s));
  },
  98,
);
