__d(
  "WAWebPendingEmailInviteUtils",
  ["fbt", "WATimeUtils", "WAWebGroupEmailInviteComposerUtils"],
  function (t, n, r, o, a, i, l, s) {
    var e = 1e3,
      u = 7,
      c = u * o("WATimeUtils").DAY_MILLISECONDS,
      d = 2,
      m = d * o("WATimeUtils").DAY_MILLISECONDS,
      p = 3;
    function _(t, n) {
      return t.expireTs * e <= n;
    }
    function f(t, n, r) {
      r === void 0 && (r = c);
      var o = t.expireTs * e - n;
      return o > 0 && o <= r;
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
    function y(t, n, r) {
      r === void 0 && (r = c);
      var o = new Date(n);
      return (
        o.setHours(24, 0, 0, 0),
        t.reduce(function (t, o) {
          var a = o.expireTs,
            i = a * e;
          return [i - r, i].reduce(function (e, t) {
            return t > n && t < e ? t : e;
          }, t);
        }, o.getTime())
      );
    }
    function C(e, t, n, r, o) {
      return (
        o === void 0 && (o = c),
        e
          .filter(function (e) {
            return b(e.email, t) && (!n || f(e, r, o));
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
