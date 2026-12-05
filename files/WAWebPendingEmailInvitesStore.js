__d(
  "WAWebPendingEmailInvitesStore",
  ["react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = s.useCallback,
      c = s.useSyncExternalStore,
      d = {
        accessGeneration: 0,
        forbiddenReason: null,
        hasUnconfirmedCreate: !1,
        invites: [],
        invitesUpdatedAtMs: 0,
        lastConfirmedList: null,
        listState: "idle",
        notSent: [],
        remindingInviteIds: new Set(),
        remindUnavailableInviteIds: new Set(),
        removedInviteIds: new Set(),
        resending: !1,
        unconfirmedRemindInviteIds: new Set(),
      },
      m = new Map(),
      p = new Map();
    function _(e) {
      var t;
      return (t = m.get(e)) != null ? t : d;
    }
    function f(e, t) {
      var n,
        r = _(e),
        o = t(r);
      o !== r &&
        (m.set(e, o),
        (n = p.get(e)) == null ||
          n.forEach(function (e) {
            return e();
          }));
    }
    function g(e) {
      f(e, function (e) {
        return babelHelpers.extends({}, e, {
          accessGeneration: e.accessGeneration + 1,
          hasUnconfirmedCreate: !1,
          invites: [],
          invitesUpdatedAtMs: 0,
          lastConfirmedList: null,
          listState: e.listState === "forbidden" ? "forbidden" : "idle",
          notSent: [],
          remindingInviteIds: new Set(),
          remindUnavailableInviteIds: new Set(),
          resending: !1,
          unconfirmedRemindInviteIds: new Set(),
        });
      });
    }
    function h(e, t) {
      var n,
        r = (n = p.get(e)) != null ? n : new Set();
      return (
        r.add(t),
        p.set(e, r),
        function () {
          (r.delete(t), r.size === 0 && p.delete(e));
        }
      );
    }
    function y(e) {
      var t = u(
        function (t) {
          return h(e, t);
        },
        [e],
      );
      return c(t, function () {
        return _(e);
      });
    }
    ((l.getPendingEmailInvitesState = _),
      (l.updatePendingEmailInvitesState = f),
      (l.clearPendingEmailInvitesOnRoleLoss = g),
      (l.subscribePendingEmailInvites = h),
      (l.usePendingEmailInvites = y));
  },
  98,
);
