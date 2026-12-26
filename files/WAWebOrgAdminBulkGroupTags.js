__d(
  "WAWebOrgAdminBulkGroupTags",
  ["fbt", "WAWebOrgAdminBulkGroupPlan", "WAWebOrgAdminGroupCandidate"],
  function (t, n, r, o, a, i, l, s) {
    var e = ["member_tag", "secondary_member_tag"],
      u = ["member_tag"];
    function c(t) {
      return e.filter(function (e) {
        return t.some(function (t) {
          return (
            o("WAWebOrgAdminBulkGroupPlan").getOrgAdminBulkGroupCandidateTag(
              t,
              e,
            ) != null
          );
        });
      });
    }
    function d(e) {
      return e.length === 0 ? u : e;
    }
    function m(e, t) {
      var n = t.filter(
          o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate,
        ),
        r = d(c(n)),
        a =
          o(
            "WAWebOrgAdminBulkGroupPlan",
          ).filterOrgAdminBulkGroupCandidatesToScope(n, e.scope).length > 0
            ? e.scope
            : null,
        i = e.tags.filter(function (e) {
          return r.includes(e);
        });
      return a === e.scope && i.length === e.tags.length
        ? e
        : { scope: a, tags: i };
    }
    function p(e, t) {
      var n =
        e === "member_tag"
          ? t == null
            ? void 0
            : t.memberTagName
          : t == null
            ? void 0
            : t.secondaryMemberTagName;
      return n != null
        ? n
        : e === "member_tag"
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "");
    }
    ((l.getOrgAdminBulkGroupTagsWithValues = c),
      (l.getOrgAdminBulkGroupSplitTags = d),
      (l.getOrgAdminBulkGroupAvailableSelection = m),
      (l.getOrgAdminBulkGroupTagLabel = p));
  },
  226,
);
