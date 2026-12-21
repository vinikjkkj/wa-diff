__d(
  "WAWebWorkDirectoryContactUtils",
  [
    "WAWebChatCollection",
    "WAWebLidMigrationUtils",
    "WAWebReachoutTimelockUtils",
    "WAWebUserUtils",
    "WAWebWorkDirectoryContactModel",
    "WAWebWorkDirectoryMemberActions",
    "WAWebWorkDirectoryMemberUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3,
      s = new WeakMap();
    function u(e, t, n) {
      var r = new Set(n);
      return (
        r.add(o("WAWebUserUtils").getMeLidUserOrThrow()),
        o("WAWebWorkDirectoryMemberUtils")
          .filterWorkDirectoryMembers(e, t)
          .flatMap(function (e) {
            var t = e.lid;
            return t == null ||
              !o("WAWebWorkDirectoryMemberUtils").canSelectWorkDirectoryMember(
                e,
              ) ||
              r.has(t)
              ? []
              : (r.add(t), [b(e, t)]);
          })
      );
    }
    function c(e) {
      return e.flatMap(function (e) {
        var t = C(e);
        return t == null ? [] : [t];
      });
    }
    function d(e) {
      return e.flatMap(function (e) {
        return e.accountLid == null ? [] : [e.accountLid];
      });
    }
    function m(t) {
      return t.replace(/\s/g, "").length >= e;
    }
    function p(e, t) {
      return t.length === 0
        ? e
        : e.filter(function (e) {
            var n = C(e);
            return n == null || !y(t, n);
          });
    }
    function _(e) {
      return o("WAWebWorkDirectoryMemberActions").getWorkDirectoryMemberContact(
        e.id,
        e.name,
      );
    }
    function f(e) {
      var t;
      return (
        o("WAWebReachoutTimelockUtils").isUserReachoutTimelockedAndVisible() &&
        ((t = o("WAWebChatCollection").ChatCollection.getChatByAccountLid(
          e.id,
        )) == null
          ? void 0
          : t.getTcToken()) == null
      );
    }
    function g(e) {
      var t = e[0];
      return t == null || f(t) ? null : t;
    }
    function h(e, t) {
      var n = t == null ? null : o("WAWebLidMigrationUtils").toLid(t);
      return n != null && y(e, n);
    }
    function y(e, t) {
      return e.some(function (e) {
        return e.id.equals(t);
      });
    }
    function C(e) {
      return e.id.isRegularUser()
        ? o("WAWebLidMigrationUtils").toUserLid(e.id)
        : null;
    }
    function b(e, t) {
      var n = s.get(e);
      if (n != null) return n;
      var r = new (o("WAWebWorkDirectoryContactModel").WorkDirectoryContact)({
        details: o(
          "WAWebWorkDirectoryMemberUtils",
        ).getWorkDirectoryMemberDetails(e),
        id: t,
        memberId: e.memberId,
        name: e.name,
      });
      return (s.set(e, r), r);
    }
    ((l.searchWorkDirectoryContacts = u),
      (l.getContactLids = c),
      (l.getChatLids = d),
      (l.isWorkDirectoryQueryLongEnough = m),
      (l.withoutWorkDirectoryContacts = p),
      (l.getWorkDirectoryContactModel = _),
      (l.isWorkDirectoryContactRestricted = f),
      (l.getWorkDirectoryContactToOpenOnEnter = g),
      (l.isListedWorkDirectoryContact = h));
  },
  98,
);
