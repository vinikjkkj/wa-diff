__d(
  "WAWebContactsAndGroupsCommonGroupCounts",
  ["WAWebChatCollection", "WAWebContactsAndGroupsGroupInteractions"],
  function (t, n, r, o, a, i, l) {
    var e = new Map();
    function s() {
      return o("WAWebChatCollection").ChatCollection.filter(u);
    }
    function u(e) {
      var t = e.groupMetadata;
      return (
        e.id.isGroup() &&
        t != null &&
        t.defaultSubgroup !== !0 &&
        e.isParentGroup !== !0 &&
        !e.isLocked &&
        t.participants.iAmMember()
      );
    }
    function c(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = new Set();
          ((n = e.groupMetadata) == null ||
            n.participants.forEach(function (e) {
              var t = o("WAWebContactsAndGroupsGroupInteractions").getPersonKey(
                e.id,
              );
              t != null && r.add(t);
            }),
            r.forEach(function (e) {
              var n;
              return t.set(e, ((n = t.get(e)) != null ? n : 0) + 1);
            }));
        }),
        t
      );
    }
    function d(e, t) {
      var n;
      if (e.size === 0) return 0;
      var r = o("WAWebContactsAndGroupsGroupInteractions").getPersonKey(t);
      return r != null && (n = e.get(r)) != null ? n : 0;
    }
    ((l.NO_COMMON_GROUP_COUNTS = e),
      (l.getCommonGroupChats = s),
      (l.isCommonGroupChat = u),
      (l.getCommonGroupCounts = c),
      (l.getCommonGroupCount = d));
  },
  98,
);
