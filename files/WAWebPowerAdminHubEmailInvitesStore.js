__d(
  "WAWebPowerAdminHubEmailInvitesStore",
  [
    "WAWebPendingEmailInviteUtils",
    "WAWebPendingEmailInvitesStore",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
        groups: new Map(),
        queuedReminderKeys: new Set(),
        runId: 0,
        settled: !1,
      },
      s = { status: "unconfirmed" },
      u = 0,
      c = e,
      d = new AbortController(),
      m = 0,
      p = new Set();
    function _() {
      return c;
    }
    function f(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function g() {
      return d.signal;
    }
    function h() {
      m += 1;
      var e = !1;
      return function () {
        e ||
          ((e = !0),
          (m -= 1),
          m === 0 &&
            r("setTimeout")(function () {
              m === 0 && y();
            }, u));
      };
    }
    function y() {
      (d.abort(),
        (d = new AbortController()),
        k(
          babelHelpers.extends({}, c, {
            groups: new Map(),
            runId: c.runId + 1,
            settled: !1,
          }),
        ));
    }
    function C(e) {
      e === c.runId &&
        !c.settled &&
        !Array.from(c.groups.values()).includes("loading") &&
        k(babelHelpers.extends({}, c, { settled: !0 }));
    }
    function b(e, t) {
      if (e.length !== 0) {
        var n = new Set(c.queuedReminderKeys);
        (e.forEach(function (e) {
          return t ? n.add(e) : n.delete(e);
        }),
          k(babelHelpers.extends({}, c, { queuedReminderKeys: n })));
      }
    }
    function v(e, t, n) {
      if (!(e !== c.runId || t.length === 0)) {
        var r = new Map(c.groups);
        (t.forEach(function (e) {
          return r.set(e, n);
        }),
          k(babelHelpers.extends({}, c, { groups: r })));
      }
    }
    function S(e, t) {
      return JSON.stringify([e, t]);
    }
    function R(e, t) {
      var n = e.map(function (e) {
          var n = e.groupJid;
          return t.groups.get(n);
        }),
        r = n.some(function (e) {
          return e == null || e === "loading";
        });
      if (r && !t.settled) return s;
      var a = 0,
        i = !r,
        l = e.flatMap(function (e, r) {
          var l = o(
            "WAWebPendingEmailInvitesStore",
          ).getPendingEmailInvitesState(e.groupJid);
          return n[r] === "forbidden" || l.listState === "forbidden"
            ? []
            : l.listState !== "loaded"
              ? ((i = !1), [])
              : n[r] !== "loaded" && ((i = !1), l.lastConfirmedList == null)
                ? []
                : ((a = Math.max(a, l.invitesUpdatedAtMs)),
                  l.invites.map(function (n) {
                    return {
                      canRemind:
                        o("WAWebPendingEmailInviteUtils").canRemindEmailInvite(
                          n,
                        ) &&
                        !l.remindUnavailableInviteIds.has(n.inviteId) &&
                        !l.unconfirmedRemindInviteIds.has(n.inviteId),
                      invite: n,
                      reminding:
                        l.remindingInviteIds.has(n.inviteId) ||
                        t.queuedReminderKeys.has(S(e.groupJid, n.inviteId)),
                      source: e,
                    };
                  }));
        });
      return {
        complete: i,
        pending: r,
        records: l,
        status: "confirmed",
        updatedAtMs: a,
      };
    }
    function L(e, t, n) {
      if (e.status === "unconfirmed") return s;
      var r = new Set(),
        o = e.records
          .filter(function (e) {
            var t = e.invite,
              n = e.source,
              o = S(n.groupJid, t.inviteId),
              a = !r.has(o);
            return (r.add(o), a);
          })
          .map(function (e) {
            var r = e.canRemind,
              o = e.invite,
              a = e.reminding,
              i = e.source;
            return {
              canRemind: r,
              chat: i.chat,
              email: o.email,
              expireTs: o.expireTs,
              groupJid: i.groupJid,
              inviteId: o.inviteId,
              key: S(i.groupJid, o.inviteId),
              kind: "email",
              reminding: a,
              remindersCount: o.remindersCount,
              status: E(o, t, n),
            };
          })
          .sort(function (e, t) {
            return e.expireTs === t.expireTs
              ? e.key.localeCompare(t.key)
              : e.expireTs - t.expireTs;
          });
      return {
        complete: e.complete,
        invites: o,
        nowMs: t,
        pending: e.pending,
        status: "confirmed",
      };
    }
    function E(e, t, n) {
      return o("WAWebPendingEmailInviteUtils").isEmailInviteExpired(e, t)
        ? "expired"
        : o("WAWebPendingEmailInviteUtils").isEmailInviteExpiringSoon(e, t, n)
          ? "expiring_soon"
          : "active";
    }
    function k(e) {
      ((c = e),
        p.forEach(function (e) {
          return e();
        }));
    }
    ((l.getHubEmailInvitesState = _),
      (l.subscribeHubEmailInvites = f),
      (l.getHubEmailInvitesSignal = g),
      (l.retainHubEmailInvites = h),
      (l.clearHubEmailInvites = y),
      (l.markHubEmailInvitesSettled = C),
      (l.updateQueuedHubEmailInviteReminders = b),
      (l.markHubEmailInviteGroups = v),
      (l.getHubEmailInviteKey = S),
      (l.readHubEmailInviteRecords = R),
      (l.toHubEmailInvites = L),
      (l.getHubEmailInviteStatus = E));
  },
  98,
);
