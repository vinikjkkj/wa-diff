__d(
  "WAWebContactsAndGroupsJoinRequestsSnapshot",
  ["WAWebEventEmitter"],
  function (t, n, r, o, a, i, l) {
    var e = {
        adminGroupCount: 0,
        isCountKnown: !1,
        isSampleData: !1,
        pendingRequestCount: 0,
        pendingRequestGroups: [],
      },
      s = new (r("WAWebEventEmitter"))(),
      u = e;
    function c() {
      return u;
    }
    function d(e) {
      p(u, e) || ((u = e), s.trigger("change"));
    }
    function m() {
      d(e);
    }
    function p(e, t) {
      return (
        e.adminGroupCount === t.adminGroupCount &&
        e.isCountKnown === t.isCountKnown &&
        e.isSampleData === t.isSampleData &&
        e.pendingRequestCount === t.pendingRequestCount &&
        e.pendingRequestGroups === t.pendingRequestGroups
      );
    }
    ((l.contactsAndGroupsJoinRequestsSnapshot = s),
      (l.getContactsAndGroupsJoinRequestsSnapshot = c),
      (l.publishContactsAndGroupsJoinRequestsSnapshot = d),
      (l.clearContactsAndGroupsJoinRequestsSnapshot = m));
  },
  98,
);
