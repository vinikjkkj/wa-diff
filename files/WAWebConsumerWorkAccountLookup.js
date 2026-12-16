__d(
  "WAWebConsumerWorkAccountLookup",
  [
    "WAWebConsumerWorkIdentityGating",
    "WAWebLidMigrationUtils",
    "WAWebUserUtils",
    "cr:17143",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("cr:17143") == null ? void 0 : n("cr:17143").ContactCollection;
    function s(e) {
      return e != null && p(e)
        ? o("WAWebLidMigrationUtils").toUserLid(e)
        : null;
    }
    function u(t) {
      return t != null && !t.isLid() && p(t) ? e : null;
    }
    function c(t) {
      return t == null ? null : e == null ? void 0 : e.get(t);
    }
    function d(e) {
      var t;
      return ((t = c(s(e))) == null ? void 0 : t.isWorkAccount) === !0;
    }
    function m() {
      return e;
    }
    function p(t) {
      return (
        e != null &&
        o("WAWebConsumerWorkIdentityGating").isConsumerWorkIdentityEnabled() &&
        t.isUser() &&
        !o("WAWebUserUtils").isMeAccount(t)
      );
    }
    ((l.getConsumerWorkAccountCandidateLid = s),
      (l.getContactCollectionForLidMappings = u),
      (l.getConsumerWorkAccountContact = c),
      (l.isConsumerWorkAccount = d),
      (l.getContactCollectionForWorkAccounts = m));
  },
  98,
);
