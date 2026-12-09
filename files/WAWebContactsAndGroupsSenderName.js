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
    function s(t, n) {
      var r,
        a = o("WAWebContactCollection").ContactCollection.gadd(n),
        i = e(t, n);
      if (i === "") return null;
      if (i.startsWith("@")) return { kind: "name", text: i.slice(1) };
      if (o("WAWebFrontendContactGetters").getIsMyContact(a))
        return { kind: "contact", text: i };
      var l =
        (r = o("WAWebFrontendContactGetters").getShownMemberName(a)) != null
          ? r
          : o("WAWebContactGetters").getNotifyName(a);
      if (l != null) return { kind: "name", text: l };
      var s = i.replace(/\D/g, "");
      return s === "" ? null : { kind: "number", text: s };
    }
    ((l.getContactsAndGroupsSenderName = e),
      (l.getContactsAndGroupsSenderSortKey = s));
  },
  98,
);
