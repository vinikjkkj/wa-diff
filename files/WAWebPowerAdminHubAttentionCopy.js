__d(
  "WAWebPowerAdminHubAttentionCopy",
  ["fbt", "intlNumUtils"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(e, "number of people"),
        s._plural(t, "number of groups"),
      ]);
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d(e) {
      return s._(/*BTDS*/ "", [
        s._param("number of open invites", r("intlNumUtils").formatNumber(e), [
          0,
          e,
        ]),
      ]);
    }
    function m(e, t) {
      var n = t ? null : p(e);
      return n == null
        ? d(e.length)
        : s._(/*BTDS*/ "", [
            s._param(
              "number of open invites",
              r("intlNumUtils").formatNumber(e.length),
              [0, e.length],
            ),
            s._param("expiry detail", n),
          ]);
    }
    function p(e) {
      var t = e.filter(function (e) {
        var t = e.status;
        return t === "expired";
      }).length;
      if (t > 0)
        return s._(/*BTDS*/ "", [
          s._param(
            "number of expired invites",
            r("intlNumUtils").formatNumber(t),
            [0, t],
          ),
        ]);
      var n = e.filter(function (e) {
        var t = e.status;
        return t === "expiring_soon";
      }).length;
      return n > 0
        ? s._(/*BTDS*/ "", [
            s._param(
              "number of invites expiring soon",
              r("intlNumUtils").formatNumber(n),
              [0, n],
            ),
          ])
        : null;
    }
    ((l.getJoinRequestsTitle = e),
      (l.formatJoinRequestsSummary = u),
      (l.getInvitesTitle = c),
      (l.formatOpenInvitesSummary = d),
      (l.formatInvitesSummary = m));
  },
  226,
);
