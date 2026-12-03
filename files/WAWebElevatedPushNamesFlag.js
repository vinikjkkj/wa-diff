__d(
  "WAWebElevatedPushNamesFlag",
  [
    "WAWebChatGetters",
    "WAWebContactGetters",
    "WAWebFrontendChatGetters",
    "WAWebFrontendContactGetters",
    "WAWebStateUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (!e) return !1;
      var t = o("WAWebStateUtils").unproxy(e);
      return s({
        isCAG: o("WAWebFrontendChatGetters").getIsCAG(t),
        isGroup: o("WAWebChatGetters").getIsGroup(t),
        participantCount: t.getParticipantCount(),
      });
    }
    function s(e) {
      var t = e.isCAG,
        n = e.isGroup,
        r = e.participantCount;
      return n && (t || r > 2);
    }
    function u(e) {
      if (!e) return !1;
      var t = o("WAWebStateUtils").unproxy(e);
      return (
        o("WAWebChatGetters").getIsGroup(t) &&
        (o("WAWebFrontendChatGetters").getIsCAG(t) ||
          t.getParticipantCount() > 2)
      );
    }
    function c(e) {
      if (e == null) return !1;
      var t = o("WAWebStateUtils").unproxy(e);
      return d({
        formattedName: o("WAWebFrontendContactGetters").getFormattedName(t),
        formattedUsernameOrPhone: o(
          "WAWebFrontendContactGetters",
        ).getFormattedUsernameOrPhone(t),
        notifyName: o("WAWebContactGetters").getNotifyName(t),
      });
    }
    function d(e) {
      var t = e.formattedName,
        n = e.formattedUsernameOrPhone,
        r = e.notifyName;
      return t === n && r != null && r !== "";
    }
    ((l.elevatedPushNamesEnabled = e),
      (l.elevatedPushNamesEnabledFor = s),
      (l.elevatedPushNamesM2Enabled = u),
      (l.pushNameCanBeUsed = c),
      (l.pushNameCanBeUsedFor = d));
  },
  98,
);
