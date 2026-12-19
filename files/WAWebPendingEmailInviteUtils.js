__d(
  "WAWebPendingEmailInviteUtils",
  ["fbt", "WATimeUtils", "WAWebGroupEmailInviteComposerUtils"],
  function (t, n, r, o, a, i, l, s) {
    var e = 1e3,
      u = 7,
      c = u * o("WATimeUtils").DAY_MILLISECONDS,
      d = 3,
      m = d * o("WATimeUtils").DAY_MILLISECONDS,
      p = 3;
    function _(t, n) {
      return t.expireTs * e <= n;
    }
    function f(t, n, r, o) {
      (r === void 0 && (r = c), o === void 0 && (o = !1));
      var a = t.expireTs * e - n;
      return a > 0 && (o ? a < r : a <= r);
    }
    function g(e) {
      var t;
      return ((t = e.remindersCount) != null ? t : 0) < p;
    }
    function h(t, n) {
      if (_(t, n)) return s._(/*BTDS*/ "");
      var r = v(t.expireTs * e, n);
      return r === 0
        ? s._(/*BTDS*/ "")
        : r === 1
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "", [s._plural(r, "number")]);
    }
    function y(t, n, r, o) {
      (r === void 0 && (r = c), o === void 0 && (o = !1));
      var a = new Date(n);
      return (
        a.setHours(24, 0, 0, 0),
        t.reduce(function (t, a) {
          var i = a.expireTs,
            l = i * e,
            s = l - r + (o ? 1 : 0);
          return [s, l].reduce(function (e, t) {
            return t > n && t < e ? t : e;
          }, t);
        }, a.getTime())
      );
    }
    function C(e, t, n, r, o, a) {
      return (
        o === void 0 && (o = c),
        a === void 0 && (a = !1),
        e
          .filter(function (e) {
            return b(e.email, t) && (!n || f(e, r, o, a));
          })
          .sort(function (e, t) {
            return e.expireTs - t.expireTs;
          })
      );
    }
    function b(e, t) {
      return o("WAWebGroupEmailInviteComposerUtils")
        .normalizeEmail(e)
        .includes(o("WAWebGroupEmailInviteComposerUtils").normalizeEmail(t));
    }
    function v(e, t) {
      return Math.round((S(e) - S(t)) / o("WATimeUtils").DAY_MILLISECONDS);
    }
    function S(e) {
      var t = new Date(e);
      return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
    }
    ((l.GROUP_EMAIL_INVITE_EXPIRING_SOON_WINDOW_MS = m),
      (l.isEmailInviteExpired = _),
      (l.isEmailInviteExpiringSoon = f),
      (l.canRemindEmailInvite = g),
      (l.getEmailInviteExpiryLabel = h),
      (l.getNextEmailInviteChangeMs = y),
      (l.filterPendingEmailInvites = C),
      (l.matchesEmailInviteSearch = b));
  },
  226,
);
