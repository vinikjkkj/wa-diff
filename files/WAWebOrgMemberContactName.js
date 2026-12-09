__d(
  "WAWebOrgMemberContactName",
  [
    "WAWebOrgCollection",
    "WAWebOrgGatingUtils",
    "WAWebOrgMemberLidEligibility",
    "WAWebUserUtils",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (
        !o("WAWebOrgGatingUtils").isOrgsEnabled() ||
        o("WAWebUserUtils").isMeAccount(e)
      )
        return null;
      var t = o("WAWebOrgMemberLidEligibility").getWAWebOrgMemberLid(e);
      return t == null ? null : d(t.user);
    }
    function s(e, t) {
      if (
        t == null ||
        t.isAiHub() ||
        o("WAWebUserUtils").isMeAccount(e != null ? e : t)
      )
        return null;
      var n = o("WAWebOrgMemberLidEligibility").getWAWebOrgMemberLid(t);
      return n == null ? null : o("WAWebWidToJid").userLidtoLidUserJid(n);
    }
    function u(e) {
      var t,
        n = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        r =
          (t = o("WAWebOrgCollection").OrgCollection.get(e)) == null ||
          (t = t.members.get(n)) == null
            ? void 0
            : t.memberName;
      return r != null && r !== ""
        ? r
        : o("WAWebOrgCollection")
            .OrgCollection.getOrderedOrgs()
            .map(function (e) {
              var t;
              return (t = e.members.get(n)) == null ? void 0 : t.memberName;
            })
            .find(function (e) {
              return e != null && e !== "";
            });
    }
    function c() {
      var e = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        t = o("WAWebOrgCollection")
          .OrgCollection.getOrderedOrgs()
          .map(function (t) {
            return t.members.get(e);
          })
          .find(function (e) {
            return e != null && e.memberName !== "";
          });
      return t == null
        ? null
        : {
            firstName: t.firstName !== "" ? t.firstName : t.memberName,
            lastName:
              t.firstName !== "" && t.lastName !== "" ? t.lastName : null,
          };
    }
    function d(e) {
      var t,
        n,
        r,
        a,
        i,
        l,
        s = [];
      if (
        (o("WAWebOrgCollection")
          .OrgCollection.getOrderedOrgs()
          .forEach(function (t) {
            var n = t.members.get(e);
            n != null && s.push([t.id, n]);
          }),
        s.length === 0)
      )
        return null;
      var u = s[0],
        c = u[0],
        d = u[1],
        m = s.map(function (e) {
          var t = e[1];
          return t;
        }),
        p = m.find(function (e) {
          return e.memberName !== "";
        });
      return {
        firstName: (t = p == null ? void 0 : p.firstName) != null ? t : "",
        memberName: (n = p == null ? void 0 : p.memberName) != null ? n : "",
        orgIds: s.map(function (e) {
          var t = e[0];
          return t;
        }),
        phoneNumber:
          (r =
            (a = m.find(function (e) {
              return e.phoneNumber != null;
            })) == null
              ? void 0
              : a.phoneNumber) != null
            ? r
            : null,
        primaryOrgId: c,
        primaryOrgMemberTag: d.memberTag,
        username:
          (i =
            (l = m.find(function (e) {
              return e.username != null;
            })) == null
              ? void 0
              : l.username) != null
            ? i
            : null,
      };
    }
    ((l.getKnownOrgMember = e),
      (l.getOrgMemberBadgeLid = s),
      (l.getViewerOrgMemberName = u),
      (l.getViewerOrgDisplayName = c));
  },
  98,
);
