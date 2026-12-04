__d(
  "WAWebPendingEmailInviteListConfirmation",
  ["WATimeUtils", "WAWebPendingEmailInviteListUpdates"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      var a = t.filter(function (t) {
          var n = t.inviteId;
          return !e.removedInviteIds.has(n) || r.has(n);
        }),
        i = new Set(
          a.map(function (e) {
            var t = e.inviteId;
            return t;
          }),
        ),
        l = new Map(
          e.invites.map(function (e) {
            return [e.inviteId, e];
          }),
        ),
        u = e.unconfirmedRemindInviteIds;
      return babelHelpers.extends({}, e, {
        forbiddenReason: null,
        hasUnconfirmedCreate: !1,
        invites: a.map(function (e) {
          return c(e, l.get(e.inviteId));
        }),
        invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
        lastConfirmedList: { inviteIds: i, loadId: n },
        listState: "loaded",
        notSent: o("WAWebPendingEmailInviteListUpdates").withoutEmails(
          e.notSent,
          a.map(function (e) {
            var t = e.email;
            return t;
          }),
        ),
        removedInviteIds: s(e, i),
        unconfirmedRemindInviteIds: new Set(
          a
            .filter(function (e) {
              return e.remindersCount == null && u.has(e.inviteId);
            })
            .map(function (e) {
              var t = e.inviteId;
              return t;
            }),
        ),
      });
    }
    function s(e, t) {
      var n = new Set(e.removedInviteIds);
      return (
        e.invites.forEach(function (e) {
          var r = e.inviteId;
          t.has(r) || n.add(r);
        }),
        t.forEach(function (e) {
          return n.delete(e);
        }),
        n
      );
    }
    function u(e, t) {
      return (
        t === void 0 && (t = "not_admin"),
        babelHelpers.extends({}, e, {
          accessGeneration: e.accessGeneration + 1,
          forbiddenReason: t,
          hasUnconfirmedCreate: !1,
          invites: [],
          invitesUpdatedAtMs: 0,
          lastConfirmedList: null,
          listState: "forbidden",
          notSent: [],
          remindingInviteIds: new Set(),
          remindUnavailableInviteIds: new Set(),
          resending: !1,
          unconfirmedRemindInviteIds: new Set(),
        })
      );
    }
    function c(e, t) {
      var n = t == null ? void 0 : t.remindersCount;
      return t != null && n != null && e.remindersCount != null
        ? n > e.remindersCount
          ? t
          : e
        : e.remindersCount == null && n != null
          ? babelHelpers.extends({}, e, { remindersCount: n })
          : e;
    }
    ((l.applyConfirmedEmailInviteList = e),
      (l.clearInaccessibleEmailInviteList = u),
      (l.preserveReminderCount = c));
  },
  98,
);
