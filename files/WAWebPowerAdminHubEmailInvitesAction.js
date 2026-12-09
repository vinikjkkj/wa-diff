__d(
  "WAWebPowerAdminHubEmailInvitesAction",
  [
    "WAWebABProps",
    "WAWebEmailInviteGating",
    "WAWebPendingEmailInviteRemindActions",
    "WAWebPendingEmailInviteUtils",
    "WAWebPendingEmailInvitesActions",
    "WAWebPendingEmailInvitesEligibility",
    "WAWebPendingEmailInvitesStore",
    "WAWebPowerAdminHubEmailInvitesStore",
    "WAWebWidToJid",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 4,
      s = 20,
      u = L(e),
      c = L(e);
    function d() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebABProps").getABPropConfigValue("web_admin_hub") &&
        o("WAWebEmailInviteGating").isEmailInviteM3Enabled()
      );
    }
    function m(e) {
      var t = e.groupMetadata;
      return (
        t != null &&
        d() &&
        o(
          "WAWebPendingEmailInvitesEligibility",
        ).isPendingEmailInvitesGroupEligible(t)
      );
    }
    async function p(e, t) {
      var n = o(
          "WAWebPowerAdminHubEmailInvitesStore",
        ).getHubEmailInvitesState(),
        r = n.groups,
        a = n.runId,
        i = e.filter(function (e) {
          var t = r.get(o("WAWebWidToJid").widToGroupJid(e.id));
          return (t == null || t === "error") && m(e);
        });
      (o("WAWebPowerAdminHubEmailInvitesStore").markHubEmailInviteGroups(
        a,
        i.map(function (e) {
          return o("WAWebWidToJid").widToGroupJid(e.id);
        }),
        "loading",
      ),
        await Promise.all(
          i.map(function (e) {
            return u.run(function () {
              return _(e, a, t);
            });
          }),
        ),
        o("WAWebPowerAdminHubEmailInvitesStore").markHubEmailInvitesSettled(a));
    }
    async function _(e, t, n) {
      var r = o("WAWebWidToJid").widToGroupJid(e.id),
        a = function () {
          return (
            !n.aborted &&
            o("WAWebPowerAdminHubEmailInvitesStore").getHubEmailInvitesState()
              .runId === t &&
            m(e)
          );
        };
      if (!a()) {
        o("WAWebPowerAdminHubEmailInvitesStore").markHubEmailInviteGroups(
          t,
          [r],
          n.aborted ? "error" : "forbidden",
        );
        return;
      }
      var i = o("WAWebPendingEmailInvitesActions").getPendingEmailInvitesLoadId(
        r,
      );
      await o("WAWebPendingEmailInvitesActions").loadPendingEmailInvites(r, a);
      var l = await f(r, i, n);
      o("WAWebPowerAdminHubEmailInvitesStore").markHubEmailInviteGroups(
        t,
        [r],
        a() ? l : "forbidden",
      );
    }
    function f(e, t, n) {
      return new Promise(function (r) {
        var a = function () {
            var o = n.aborted ? "error" : g(e, t);
            o != null && (i(), n.removeEventListener("abort", a), r(o));
          },
          i = o("WAWebPendingEmailInvitesStore").subscribePendingEmailInvites(
            e,
            a,
          );
        (n.addEventListener("abort", a), a());
      });
    }
    function g(e, t) {
      var n,
        r,
        a = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(e);
      if (a.listState === "forbidden") return "forbidden";
      if (
        ((n = (r = a.lastConfirmedList) == null ? void 0 : r.loadId) != null
          ? n
          : 0) > t
      )
        return "loaded";
      var i =
        o("WAWebPendingEmailInvitesActions").getPendingEmailInvitesLoadId(e) >
        t + 1;
      return a.listState === "loaded" && i
        ? "loaded"
        : a.listState === "loading" && i
          ? null
          : "error";
    }
    async function h(e, t) {
      var n = o(
          "WAWebPowerAdminHubEmailInvitesStore",
        ).getHubEmailInvitesState(),
        r = n.queuedReminderKeys,
        a = S(e).filter(function (e) {
          return !r.has(R(e));
        }),
        i = a.slice(0, s),
        l = i.map(R);
      o(
        "WAWebPowerAdminHubEmailInvitesStore",
      ).updateQueuedHubEmailInviteReminders(l, !0);
      var u;
      try {
        u = await Promise.all(
          i.map(function (e) {
            return c.run(function () {
              return y(e, t);
            });
          }),
        );
      } finally {
        o(
          "WAWebPowerAdminHubEmailInvitesStore",
        ).updateQueuedHubEmailInviteReminders(l, !1);
      }
      C(i);
      var d = { confirmed: [], failed: [], unknown: [] };
      i.forEach(function (e, t) {
        d[u[t]].push(R(e));
      });
      var m = new Set(l);
      return (
        S(e)
          .map(R)
          .filter(function (e) {
            return !m.has(e);
          })
          .forEach(function (e) {
            return d.failed.push(e);
          }),
        d
      );
    }
    async function y(e, t) {
      var n = o("WAWebWidToJid").widToGroupJid(e.chat.id),
        r = function () {
          return m(e.chat);
        };
      if ((t == null ? void 0 : t.aborted) === !0 || !r() || !b(e))
        return "failed";
      var a = await o(
        "WAWebPendingEmailInviteRemindActions",
      ).remindGroupEmailInvite(n, e.inviteId, r, !1);
      return v(a);
    }
    function C(e) {
      var t = new Map(
        e.map(function (e) {
          var t = e.chat;
          return [o("WAWebWidToJid").widToGroupJid(t.id), t];
        }),
      );
      t.forEach(function (e, t) {
        u.run(function () {
          return o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(
            t,
          ).listState === "forbidden"
            ? Promise.resolve()
            : o("WAWebPendingEmailInvitesActions").loadPendingEmailInvites(
                t,
                function () {
                  return m(e);
                },
              );
        });
      });
    }
    function b(e) {
      var t = e.chat,
        n = e.inviteId,
        r = o("WAWebPendingEmailInvitesStore").getPendingEmailInvitesState(
          o("WAWebWidToJid").widToGroupJid(t.id),
        ),
        a = r.invites.find(function (e) {
          return e.inviteId === n;
        });
      return (
        r.listState === "loaded" &&
        a != null &&
        o("WAWebPendingEmailInviteUtils").canRemindEmailInvite(a) &&
        ![
          r.remindingInviteIds,
          r.remindUnavailableInviteIds,
          r.removedInviteIds,
          r.unconfirmedRemindInviteIds,
        ].some(function (e) {
          return e.has(n);
        })
      );
    }
    function v(e) {
      return e === "reminded"
        ? "confirmed"
        : e === "failed" || e === null || e === void 0
          ? "unknown"
          : "failed";
    }
    function S(e) {
      var t = new Set();
      return e.filter(function (e) {
        var n = R(e);
        return t.has(n) ? !1 : (t.add(n), !0);
      });
    }
    function R(e) {
      var t = e.chat,
        n = e.inviteId;
      return o("WAWebPowerAdminHubEmailInvitesStore").getHubEmailInviteKey(
        o("WAWebWidToJid").widToGroupJid(t.id),
        n,
      );
    }
    function L(e) {
      var t = 0,
        n = [],
        r = function () {
          return t < e
            ? ((t += 1), Promise.resolve())
            : new Promise(function (e) {
                n.push(e);
              });
        },
        o = function () {
          var e = n.shift();
          e == null ? (t -= 1) : e();
        };
      return {
        run: async function (t) {
          await r();
          try {
            return await t();
          } finally {
            o();
          }
        },
      };
    }
    ((l.MAX_CONCURRENT_EMAIL_INVITE_REQUESTS = e),
      (l.MAX_BULK_EMAIL_INVITE_REMINDERS = s),
      (l.isHubEmailInvitesEnabled = d),
      (l.canLoadHubEmailInvites = m),
      (l.loadHubEmailInvites = p),
      (l.remindHubEmailInvites = h));
  },
  98,
);
