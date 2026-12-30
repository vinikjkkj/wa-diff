__d(
  "WAWebOrgAdminPeopleColumns",
  ["fbt", "WAWebOrgAdminRosterUploadMessages", "WAWebUICustomizationStore"],
  function (t, n, r, o, a, i, l, s) {
    var e = [
        "phone",
        "email",
        "member_tag",
        "secondary_member_tag",
        "status",
        "groups",
      ],
      u = "org_admin_people_hidden_columns:";
    function c(t, n, r, o) {
      return (
        r === void 0 && (r = !1),
        o === void 0 && (o = !0),
        e.filter(function (e) {
          return (
            (e !== "email" || t) &&
            (e !== "groups" || n) &&
            (e !== "member_tag" || o) &&
            (e !== "secondary_member_tag" || r)
          );
        })
      );
    }
    function d(e) {
      return new Set(
        o("WAWebUICustomizationStore").getCustomization("" + u + e, _, []),
      );
    }
    function m(t, n) {
      o("WAWebUICustomizationStore").saveCustomization(
        "" + u + t,
        e.filter(function (e) {
          return n.has(e);
        }),
      );
    }
    function p(e, t) {
      return (function (e) {
        if (e === "name") return s._(/*BTDS*/ "");
        if (e === "phone") return s._(/*BTDS*/ "");
        if (e === "email") return s._(/*BTDS*/ "");
        if (e === "member_tag" || e === "secondary_member_tag") {
          var n = e;
          return o(
            "WAWebOrgAdminRosterUploadMessages",
          ).getOrgAdminRosterUploadColumnLabel(n, t);
        }
        if (e === "status") return s._(/*BTDS*/ "");
        if (e === "groups") return s._(/*BTDS*/ "");
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function _(t) {
      if (!Array.isArray(t)) return null;
      var n = new Set(t);
      return e.filter(function (e) {
        return n.has(e);
      });
    }
    ((l.ORG_ADMIN_PEOPLE_HIDEABLE_COLUMNS = e),
      (l.getOrgAdminPeopleAvailableColumns = c),
      (l.getOrgAdminPeopleHiddenColumns = d),
      (l.saveOrgAdminPeopleHiddenColumns = m),
      (l.getOrgAdminPeopleColumnLabel = p));
  },
  226,
);
