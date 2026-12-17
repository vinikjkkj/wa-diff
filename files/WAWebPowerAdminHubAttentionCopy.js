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
    ((l.getJoinRequestsTitle = e),
      (l.formatJoinRequestsSummary = u),
      (l.getInvitesTitle = c),
      (l.formatOpenInvitesSummary = d));
  },
  226,
);
