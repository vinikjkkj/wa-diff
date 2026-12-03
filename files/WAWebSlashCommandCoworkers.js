__d(
  "WAWebSlashCommandCoworkers",
  [
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebLidMigrationUtils",
    "WAWebNoop",
    "WAWebOrgCollection",
    "WAWebOrgGatingUtils",
    "WAWebOrgLazyActions",
    "WAWebOrgMemberContactName",
    "WAWebPhoneNumberSearch",
    "WAWebUserUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set([
        (e = o("WAWebWamEnumOppositeVisibleIdentificationType"))
          .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.SAVED_CONTACT_NAME,
        e.OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.VERIFIED_BUSINESS_NAME,
        e.OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.USERNAME,
        e.OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PUSHNAME,
      ]),
      u = "90000000000001";
    function c(e) {
      var t = o("WAWebContactCollection").ContactCollection.get(e);
      if (t == null) return null;
      var n = o("WAWebFrontendContactGetters").getFormattedNameAndType(t),
        r = n.displayName,
        a = n.type;
      return a != null &&
        s.has(a) &&
        !o("WAWebPhoneNumberSearch").isPhoneNumberLike(r)
        ? r
        : null;
    }
    function d(e) {
      return g(e) ? y(o("WAWebLidMigrationUtils").toPn(e)) : null;
    }
    function m(e, t) {
      var n = o("WAWebOrgGatingUtils").isOrgsEnabled() ? e.flatMap(f) : [];
      if (n.length === 0) return r("WAWebNoop");
      var a = !0;
      return (
        o("WAWebOrgCollection").OrgCollection.on(
          o("WAWebOrgCollection").ORG_MEMBERS_APPLIED,
          t,
        ),
        o("WAWebOrgLazyActions")
          .loadOrgRequestContactAction()
          .then(
            function (e) {
              a &&
                n.forEach(function (t) {
                  e.requestOrgContact(t.user);
                });
            },
            function () {},
          ),
        function () {
          ((a = !1),
            o("WAWebOrgCollection").OrgCollection.off(
              o("WAWebOrgCollection").ORG_MEMBERS_APPLIED,
              t,
            ));
        }
      );
    }
    function p(e) {
      return (
        e != null && e.isRegularUser() && !o("WAWebUserUtils").isMeAccount(e)
      );
    }
    function _(e) {
      return h(
        e
          .map(function (e) {
            var t = e.wid;
            return t;
          })
          .filter(p),
      );
    }
    function f(e) {
      if (d(e) != null || y(o("WAWebLidMigrationUtils").toPn(e)) == null)
        return [];
      var t = o("WAWebLidMigrationUtils").toUserLid(e);
      return t != null ? [t] : [];
    }
    function g(e) {
      var t;
      return (
        ((t = o("WAWebOrgMemberContactName").getKnownOrgMember(
          o("WAWebLidMigrationUtils").toUserLid(e),
        )) == null
          ? void 0
          : t.orgIds.includes(u)) === !0
      );
    }
    function h(e) {
      var t = new Set();
      return e.filter(function (e) {
        var n = e.toString();
        return t.has(n) ? !1 : (t.add(n), !0);
      });
    }
    function y(e) {
      return e != null && !e.isLid() ? "+" + e.user : null;
    }
    ((l.getContactName = c),
      (l.getCoworkerPhone = d),
      (l.watchCoworkers = m),
      (l.isOtherPerson = p),
      (l.getMentionedPeople = _));
  },
  98,
);
