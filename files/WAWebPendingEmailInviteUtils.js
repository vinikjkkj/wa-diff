__d(
  "WAWebPendingEmailInviteUtils",
  ["fbt", "WATimeUtils", "WAWebGroupEmailInviteComposerUtils"],
  function (t, n, r, o, a, i, l, s) {
    var e = 1e3,
      u = 7,
      c = u * o("WATimeUtils").DAY_MILLISECONDS,
      d = 3;
    function m(t, n) {
      return t.expireTs * e <= n;
    }
    function p(t, n) {
      var r = t.expireTs * e - n;
      return r > 0 && r <= c;
    }
    function _(e) {
      var t;
      return ((t = e.remindersCount) != null ? t : 0) < d;
    }
    function f(t, n) {
      if (m(t, n)) return s._(/*BTDS*/ "");
      var r = C(t.expireTs * e, n);
      return r === 0
        ? s._(/*BTDS*/ "")
        : r === 1
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "", [s._plural(r, "number")]);
    }
    function g(t, n) {
      var r = new Date(n);
      return (
        r.setHours(24, 0, 0, 0),
        t.reduce(function (t, r) {
          var o = r.expireTs,
            a = o * e;
          return [a - c, a].reduce(function (e, t) {
            return t > n && t < e ? t : e;
          }, t);
        }, r.getTime())
      );
    }
    function h(e, t, n, r) {
      return e
        .filter(function (e) {
          return y(e.email, t) && (!n || p(e, r));
        })
        .sort(function (e, t) {
          return e.expireTs - t.expireTs;
        });
    }
    function y(e, t) {
      return o("WAWebGroupEmailInviteComposerUtils")
        .normalizeEmail(e)
        .includes(o("WAWebGroupEmailInviteComposerUtils").normalizeEmail(t));
    }
    function C(e, t) {
      return Math.round((b(e) - b(t)) / o("WATimeUtils").DAY_MILLISECONDS);
    }
    function b(e) {
      var t = new Date(e);
      return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
    }
    ((l.isEmailInviteExpired = m),
      (l.isEmailInviteExpiringSoon = p),
      (l.canRemindEmailInvite = _),
      (l.getEmailInviteExpiryLabel = f),
      (l.getNextEmailInviteChangeMs = g),
      (l.filterPendingEmailInvites = h),
      (l.matchesEmailInviteSearch = y));
  },
  226,
);
