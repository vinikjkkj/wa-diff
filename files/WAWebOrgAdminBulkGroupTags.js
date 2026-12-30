__d(
  "WAWebOrgAdminBulkGroupTags",
  [
    "WAWebOrgAdminBulkGroupPlan",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminRosterUploadMessages",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["member_tag", "secondary_member_tag"],
      s = ["member_tag"];
    function u(t) {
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
    function c(e) {
      return e.length === 0 ? s : e;
    }
    function d(e, t) {
      var n = t.filter(
          o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate,
        ),
        r = c(u(n)),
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
    function m(e, t) {
      return o(
        "WAWebOrgAdminRosterUploadMessages",
      ).getOrgAdminRosterUploadColumnLabel(e, t);
    }
    ((l.getOrgAdminBulkGroupTagsWithValues = u),
      (l.getOrgAdminBulkGroupSplitTags = c),
      (l.getOrgAdminBulkGroupAvailableSelection = d),
      (l.getOrgAdminBulkGroupTagLabel = m));
  },
  98,
);
