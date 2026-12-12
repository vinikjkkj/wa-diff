__d(
  "WAWebPendingEmailInvitesStore",
  [
    "WATimeUtils",
    "WAWebEmailInviteGating",
    "WAWebSocketConstants",
    "WAWebSocketModel",
    "WAWebUserUtils",
    "react",
  ],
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
      p = new Map(),
      _ = new Map(),
      f = new Set(),
      g = new Map(),
      h = new Set(),
      y = 0,
      C = !1;
    function b() {
      return y;
    }
    function v(e) {
      return f.has(e);
    }
    function S(e) {
      var t;
      ((t = m.get(e)) == null ? void 0 : t.listState) !== "forbidden" &&
        f.add(e);
    }
    function R(e) {
      O();
      var t = o("WAWebUserUtils").getMaybeMeLidUser();
      return t == null
        ? null
        : {
            accessGeneration: E(e).accessGeneration,
            actor: t,
            disconnectEpoch: y,
          };
    }
    function L(e, t) {
      return (
        o("WAWebUserUtils").getMaybeMeLidUser() === t.actor &&
        y === t.disconnectEpoch &&
        E(e).accessGeneration === t.accessGeneration
      );
    }
    function E(e) {
      var t = m.get(e);
      return t == null ? d : j(e, t);
    }
    function k(e, t) {
      O();
      var n = E(e),
        r = K(e, t(n));
      r !== n && Y(e, r);
    }
    function I(e, t, n) {
      if ((O(), o("WAWebUserUtils").getMaybeMeLidUser() === t)) {
        var r = E(e),
          a = Q(e, t);
        f.delete(e);
        var i = K(e, n(r, a));
        Y(e, i);
      }
    }
    function T(e, t) {
      var n = M(t);
      (X(e),
        k(e, function (e) {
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
            removedInviteIds: w(e.removedInviteIds, n),
            resending: !1,
            unconfirmedRemindInviteIds: new Set(),
          });
        }));
    }
    function D(e, t) {
      var n = M(t);
      n.size !== 0 &&
        k(e, function (e) {
          return N(e, n);
        });
    }
    function x(e, t) {
      var n;
      O();
      var r = (n = g.get(e)) != null ? n : new Set();
      return (
        r.add(t),
        g.set(e, r),
        function () {
          (r.delete(t), r.size === 0 && (g.delete(e), B()));
        }
      );
    }
    function $(e) {
      return (
        O(),
        h.add(e),
        function () {
          (h.delete(e), B());
        }
      );
    }
    function P(e) {
      var t = u(
        function (t) {
          return x(e, t);
        },
        [e],
      );
      return c(t, function () {
        return E(e);
      });
    }
    function N(e, t) {
      var n = e.invites.filter(function (e) {
          var n = e.inviteId;
          return !t.has(n);
        }),
        r = n.length !== e.invites.length,
        a = w(e.removedInviteIds, t),
        i = A(e.remindingInviteIds, t),
        l = A(e.remindUnavailableInviteIds, t),
        s = A(e.unconfirmedRemindInviteIds, t),
        u = F(e.lastConfirmedList, t),
        c =
          !r &&
          [
            [a, e.removedInviteIds],
            [i, e.remindingInviteIds],
            [l, e.remindUnavailableInviteIds],
            [s, e.unconfirmedRemindInviteIds],
            [u, e.lastConfirmedList],
          ].every(function (e) {
            var t = e[0],
              n = e[1];
            return t === n;
          });
      return c
        ? e
        : babelHelpers.extends({}, e, {
            invites: r ? n : e.invites,
            invitesUpdatedAtMs: r
              ? o("WATimeUtils").unixTimeMs()
              : e.invitesUpdatedAtMs,
            lastConfirmedList: u,
            remindingInviteIds: i,
            remindUnavailableInviteIds: l,
            removedInviteIds: a,
            unconfirmedRemindInviteIds: s,
          });
    }
    function M(e) {
      var t = new Set();
      if (e == null) return t;
      for (var n of e) n !== "" && t.add(n);
      return t;
    }
    function w(e, t) {
      var n = null;
      for (var r of t) e.has(r) || ((n = n != null ? n : new Set(e)), n.add(r));
      return n != null ? n : e;
    }
    function A(e, t) {
      var n = null;
      for (var r of t)
        e.has(r) && ((n = n != null ? n : new Set(e)), n.delete(r));
      return n != null ? n : e;
    }
    function F(e, t) {
      if (e == null) return null;
      var n = A(e.inviteIds, t);
      return n === e.inviteIds ? e : { inviteIds: n, loadId: e.loadId };
    }
    function O() {
      C ||
        !o("WAWebEmailInviteGating").isEmailInviteM3Enabled() ||
        ((C = !0), o("WAWebSocketModel").Socket.on("change:stream", q));
    }
    function B() {
      !C ||
        W() ||
        ((C = !1), o("WAWebSocketModel").Socket.off("change:stream", q));
    }
    function W() {
      return m.size > 0 || _.size > 0 || f.size > 0 || g.size > 0 || h.size > 0;
    }
    function q() {
      o("WAWebSocketModel").Socket.stream !==
        o("WAWebSocketConstants").SOCKET_STREAM.DISCONNECTED ||
        !o("WAWebEmailInviteGating").isEmailInviteM3Enabled() ||
        U();
    }
    function U() {
      y += 1;
      var e = o("WAWebUserUtils").getMaybeMeLidUser(),
        t = [];
      (m.forEach(function (n, r) {
        V(r, n, e) && t.push(r);
      }),
        t.forEach(function (e) {
          var t;
          (t = g.get(e)) == null ||
            t.forEach(function (e) {
              return e();
            });
        }),
        h.forEach(function (e) {
          return e();
        }));
    }
    function V(e, t, n) {
      return t.listState === "forbidden"
        ? (X(e), !1)
        : (G(e, t, n), H(e, t) && f.add(e), m.set(e, z(t)), !0);
    }
    function H(e, t) {
      return (
        t.listState !== "idle" ||
        t.invites.length > 0 ||
        t.notSent.length > 0 ||
        t.hasUnconfirmedCreate ||
        _.has(e)
      );
    }
    function G(e, t, n) {
      var r;
      if (n == null) {
        (_.delete(e), p.delete(e));
        return;
      }
      (t.notSent.length > 0 && p.get(e) === n
        ? _.set(e, { actor: n, items: t.notSent })
        : ((r = _.get(e)) == null ? void 0 : r.actor) !== n && _.delete(e),
        p.delete(e));
    }
    function z(e) {
      return babelHelpers.extends({}, e, {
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
      });
    }
    function j(e, t) {
      var n = o("WAWebUserUtils").getMaybeMeLidUser(),
        r = _.get(e);
      if (
        (r != null && (n == null || r.actor !== n) && _.delete(e),
        t.notSent.length > 0 && (n == null || p.get(e) !== n))
      ) {
        (p.delete(e), _.delete(e));
        var a = babelHelpers.extends({}, t, { notSent: [] });
        return (m.set(e, a), a);
      }
      return t;
    }
    function K(e, t) {
      if (t.listState === "forbidden")
        return (
          X(e),
          t.notSent.length > 0
            ? babelHelpers.extends({}, t, { notSent: [] })
            : t
        );
      if (t.notSent.length === 0) return (p.delete(e), t);
      var n = o("WAWebUserUtils").getMaybeMeLidUser();
      return n == null
        ? (p.delete(e), babelHelpers.extends({}, t, { notSent: [] }))
        : (p.set(e, n), t);
    }
    function Q(e, t) {
      var n = _.get(e);
      return (_.delete(e), n != null && n.actor === t ? n.items : []);
    }
    function X(e) {
      (p.delete(e), _.delete(e), f.delete(e));
    }
    function Y(e, t) {
      var n;
      (m.set(e, t),
        (n = g.get(e)) == null ||
          n.forEach(function (e) {
            return e();
          }));
    }
    ((l.getPendingEmailInvitesDisconnectEpoch = b),
      (l.isPendingEmailInvitesReauthRequired = v),
      (l.markPendingEmailInvitesReauthRequired = S),
      (l.capturePendingEmailInvitesAccess = R),
      (l.isPendingEmailInvitesAccessCurrent = L),
      (l.getPendingEmailInvitesState = E),
      (l.updatePendingEmailInvitesState = k),
      (l.confirmPendingEmailInvitesList = I),
      (l.clearPendingEmailInvitesOnRoleLoss = T),
      (l.removePendingEmailInvites = D),
      (l.subscribePendingEmailInvites = x),
      (l.subscribePendingEmailInvitesDisconnect = $),
      (l.usePendingEmailInvites = P));
  },
  98,
);
