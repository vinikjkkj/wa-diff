__d(
  "WAWebPendingEmailInviteListConfirmation",
  ["WATimeUtils", "WAWebPendingEmailInviteListUpdates"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r, a) {
      a === void 0 && (a = []);
      var i = t.filter(function (t) {
          var n = t.inviteId;
          return !e.removedInviteIds.has(n) || r.has(n);
        }),
        l = new Set(
          i.map(function (e) {
            var t = e.inviteId;
            return t;
          }),
        ),
        c = new Map(
          e.invites.map(function (e) {
            return [e.inviteId, e];
          }),
        ),
        m = e.unconfirmedRemindInviteIds;
      return babelHelpers.extends({}, e, {
        forbiddenReason: null,
        hasUnconfirmedCreate: !1,
        invites: i.map(function (e) {
          return d(e, c.get(e.inviteId));
        }),
        invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
        lastConfirmedList: { inviteIds: l, loadId: n },
        listState: "loaded",
        notSent: o("WAWebPendingEmailInviteListUpdates").withoutEmails(
          s(e.notSent, a),
          i.map(function (e) {
            var t = e.email;
            return t;
          }),
        ),
        removedInviteIds: u(e, l),
        unconfirmedRemindInviteIds: new Set(
          i
            .filter(function (e) {
              return e.remindersCount == null && m.has(e.inviteId);
            })
            .map(function (e) {
              var t = e.inviteId;
              return t;
            }),
        ),
      });
    }
    function s(e, t) {
      return t.length === 0
        ? e
        : e.length === 0
          ? t
          : [].concat(
              o("WAWebPendingEmailInviteListUpdates").withoutEmails(
                t,
                e.map(function (e) {
                  var t = e.email;
                  return t;
                }),
              ),
              e,
            );
    }
    function u(e, t) {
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
    function c(e, t) {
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
    function d(e, t) {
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
      (l.clearInaccessibleEmailInviteList = c),
      (l.preserveReminderCount = d));
  },
  98,
);
