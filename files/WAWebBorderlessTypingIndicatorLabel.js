__d(
  "WAWebBorderlessTypingIndicatorLabel",
  [
    "fbt",
    "WAWebChatCollection",
    "WAWebChatContactUtils",
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebElevatedPushNamesFlag",
    "WAWebFrontendContactGetters",
    "WAWebWidFormat",
  ],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t = e.activity,
        n = e.chatId,
        r = e.recordingUserIds,
        a = e.typingUserIds,
        i = n.isGroup(),
        l = o("WAWebElevatedPushNamesFlag").elevatedPushNamesM2Enabled(
          o("WAWebChatCollection").ChatCollection.get(n),
        );
      if (t === "recording") {
        var u = i ? r[r.length - 1] : n;
        return s._(/*BTDS*/ "", [s._param("member", c(u, l))]);
      }
      if (i && a.length > 1)
        return s._(/*BTDS*/ "", [s._param("count", a.length)]);
      var d = i ? a[a.length - 1] : n;
      return s._(/*BTDS*/ "", [s._param("member", c(d, l))]);
    }
    function u(e, t) {
      var n = o("WAWebContactCollection").ContactCollection.get(e);
      return n == null
        ? o("WAWebWidFormat").widToFormattedUser(e)
        : o("WAWebElevatedPushNamesFlag").elevatedPushNamesM2Enabled(
              o("WAWebChatCollection").ChatCollection.get(t),
            ) && o("WAWebElevatedPushNamesFlag").pushNameCanBeUsed(n)
          ? o("WAWebChatContactUtils").getFormattedNotifyName(
              o("WAWebContactGetters").getNotifyName(n),
            )
          : o("WAWebFrontendContactGetters").getFormattedShortName(n);
    }
    function c(e, t) {
      if (e == null) return "";
      var n = o("WAWebContactCollection").ContactCollection.get(e);
      return n == null
        ? o("WAWebWidFormat").widToFormattedUser(e)
        : t && o("WAWebElevatedPushNamesFlag").pushNameCanBeUsed(n)
          ? o("WAWebChatContactUtils").getAccessibleNotifyName(
              o("WAWebContactGetters").getNotifyName(n),
            )
          : o("WAWebFrontendContactGetters").getFormattedShortName(n);
    }
    ((l.getTypingIndicatorLabel = e), (l.getComposerName = u));
  },
  226,
);
