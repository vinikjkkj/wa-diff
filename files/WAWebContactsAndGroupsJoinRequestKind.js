__d(
  "WAWebContactsAndGroupsJoinRequestKind",
  ["WAWebChatCollection", "WAWebGroupType"],
  function (t, n, r, o, a, i, l) {
    var e = "join-requests:";
    function s(e) {
      return (e == null ? void 0 : e.groupType) ===
        o("WAWebGroupType").GroupType.LINKED_ANNOUNCEMENT_GROUP
        ? "community"
        : "group";
    }
    function u(t) {
      return "" + e + t.toString();
    }
    function c(t) {
      return t != null && t.startsWith(e)
        ? s(o("WAWebChatCollection").ChatCollection.get(t.slice(e.length)))
        : "group";
    }
    ((l.getJoinRequestKind = s),
      (l.getJoinRequestsTodoKey = u),
      (l.getTodoJoinRequestKind = c));
  },
  98,
);
