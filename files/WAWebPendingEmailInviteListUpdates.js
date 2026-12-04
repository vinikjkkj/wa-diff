__d(
  "WAWebPendingEmailInviteListUpdates",
  [
    "WATimeUtils",
    "WAWebEmailInviteRecipientKey",
    "WAWebGroupEmailInviteComposerUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = [],
        r = [],
        a = [],
        i = [],
        l = new Set(e),
        u = new Set();
      return (
        t.forEach(function (e) {
          var t = e.code,
            s = e.inputEmail,
            c = e.invite,
            d = o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(s);
          if (!(!l.has(s) || u.has(d))) {
            if (
              (u.add(d), c != null && (t === "OK" || t === "ALREADY_EXISTS"))
            ) {
              (t === "OK" ? n : r).push(
                babelHelpers.extends({}, c, {
                  email: o("WAWebGroupEmailInviteComposerUtils").normalizeEmail(
                    s,
                  ),
                }),
              );
              return;
            }
            if (t === "INVALID_EMAIL") {
              a.push(s);
              return;
            }
            i.push({ email: s, reason: f(t) });
          }
        }),
        i.push.apply(i, s(e, u)),
        { alreadyInvited: r, invalidEmails: a, notSent: i, sent: n }
      );
    }
    function s(e, t) {
      var n = [];
      for (var r of e) {
        var a = o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(r);
        t.has(a) || (t.add(a), n.push({ email: r, reason: "unknown" }));
      }
      return n;
    }
    function u(e, t, n) {
      if (t.length === 0) return e;
      var r = c(t, n),
        o = r.byId,
        a = r.getByEmail,
        i = e.alreadyInvited.map(function (e) {
          var t;
          return (t = a(e.email)) != null ? t : e;
        }),
        l = [];
      for (var s of e.notSent) {
        var u = a(s.email, s.reason === "unknown");
        u != null ? i.push(u) : l.push(s);
      }
      return babelHelpers.extends({}, e, {
        alreadyInvited: i,
        notSent: l,
        sent: e.sent.map(function (e) {
          var t;
          return (t = o.get(e.inviteId)) != null ? t : e;
        }),
      });
    }
    function c(e, t) {
      var n = new Map(
          e.map(function (e) {
            return [
              o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(
                e.email,
              ),
              e,
            ];
          }),
        ),
        r = new Map(
          (t ? e : []).map(function (e) {
            return [e.inviteId, e];
          }),
        );
      return {
        byId: r,
        getByEmail: function (r, a) {
          return (
            a === void 0 && (a = !1),
            t || a
              ? n.get(
                  o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(
                    r,
                  ),
                )
              : void 0
          );
        },
      };
    }
    function d(e, t) {
      var n = e.lastConfirmedList;
      return n != null && n.loadId > t ? n.inviteIds : null;
    }
    function m(e, t, n) {
      var r = d(e, n);
      return r == null
        ? !1
        : [].concat(t.sent, t.alreadyInvited).some(function (t) {
            var n = t.inviteId;
            return !r.has(n) && !e.removedInviteIds.has(n);
          });
    }
    function p(e, t, n, r) {
      if (e.listState === "forbidden") return e;
      var a = [].concat(t.sent, t.alreadyInvited),
        i = d(e, r),
        l = [].concat(a, t.notSent).map(function (e) {
          var t = e.email;
          return t;
        });
      return babelHelpers.extends({}, e, {
        hasUnconfirmedCreate: e.hasUnconfirmedCreate || m(e, t, r),
        invites: _(
          e.invites,
          a.filter(function (t) {
            var n = t.inviteId;
            return !e.removedInviteIds.has(n) && (i == null || i.has(n));
          }),
          n,
        ),
        invitesUpdatedAtMs: o("WATimeUtils").unixTimeMs(),
        notSent: [].concat(
          h(y(e.notSent, l), t.invalidEmails, "invalid"),
          t.notSent,
        ),
      });
    }
    function _(e, t, n) {
      var r = new Map(
          n.map(function (e) {
            return [e.inviteId, e];
          }),
        ),
        o = new Map(
          e.map(function (e) {
            return [e.inviteId, e];
          }),
        );
      return [].concat(
        e.filter(function (e) {
          var n = e.inviteId;
          return !t.some(function (e) {
            return e.inviteId === n;
          });
        }),
        t.map(function (e) {
          var t,
            n,
            a = o.get(e.inviteId);
          return a != null && a !== r.get(e.inviteId)
            ? babelHelpers.extends({}, a, {
                expireTs: Math.max(a.expireTs, e.expireTs),
              })
            : babelHelpers.extends({}, e, {
                email: (t = a == null ? void 0 : a.email) != null ? t : e.email,
                remindersCount:
                  (n = e.remindersCount) != null
                    ? n
                    : a == null
                      ? void 0
                      : a.remindersCount,
              });
        }),
      );
    }
    function f(e) {
      return e === "PENDING_INVITE_LIMIT_REACHED"
        ? "group_limit"
        : e === "RATE_LIMITED"
          ? "rate_limited"
          : e === "SEND_FAILED"
            ? "send_failed"
            : "unknown";
    }
    function g(e, t, n) {
      var r = h(e, t, "unknown");
      if (!n) return r;
      var a = new Set(
        e.map(function (e) {
          var t = e.email;
          return o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(
            t,
          );
        }),
      );
      return [].concat(r, s(t, a));
    }
    function h(e, t, n) {
      var r = new Set(
        t.map(o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey),
      );
      return e.map(function (e) {
        return r.has(
          o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(e.email),
        )
          ? { email: e.email, reason: n }
          : e;
      });
    }
    function y(e, t) {
      var n = new Set(
        t.map(o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey),
      );
      return e.filter(function (e) {
        var t = e.email;
        return !n.has(
          o("WAWebEmailInviteRecipientKey").getEmailInviteRecipientKey(t),
        );
      });
    }
    ((l.summarizeCreateResults = e),
      (l.reconcileCreateSummary = u),
      (l.applyCreateSummary = p),
      (l.withUnconfirmed = g),
      (l.withoutEmails = y));
  },
  98,
);
