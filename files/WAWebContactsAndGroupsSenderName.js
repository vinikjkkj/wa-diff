__d(
  "WAWebContactsAndGroupsSenderName",
  [
    "WAWebContactCollection",
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebSystemMsgContactName",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebContactCollection").ContactCollection.gadd(t);
      return o("WAWebSystemMsgContactName").resolveSystemMsgContactName({
        chat: e,
        contact: n,
        formattedName: o("WAWebFrontendContactGetters").getFormattedName(n),
        isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(n),
        notifyName: o("WAWebContactGetters").getNotifyName(n),
        shownMemberName: o("WAWebFrontendContactGetters").getShownMemberName(n),
      });
    }
    l.getContactsAndGroupsSenderName = e;
  },
  98,
);
