__d(
  "WAWebTeamLinkInviteCode",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = /^\d{6}$/,
      s = 3;
    function u(t) {
      if (!e.test(t)) return t;
      var n = t.slice(0, s) + " " + t.slice(s);
      return r("WAWebL10N").isRTL() ? r("WAWebL10N").isolateLTR(n) : n;
    }
    l.formatInviteCode = u;
  },
  98,
);
