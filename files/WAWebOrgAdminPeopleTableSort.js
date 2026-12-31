__d(
  "WAWebOrgAdminPeopleTableSort",
  [
    "WAWebOrgAdminGroupName",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminSearch",
    "WAWebOrgAdminTableSort",
    "WAWebPhoneUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = -2,
      s = -1,
      u = 0,
      c = 1,
      d = 2,
      m = 3;
    function p(e, t, n, r) {
      return (
        r === void 0 && (r = ""),
        o("WAWebOrgAdminTableSort").sortOrgAdminTableRows(
          e,
          t,
          function (e, t) {
            return h(e, t, n);
          },
          function (e) {
            return g(e, n.rosterDetailsByMemberLID);
          },
          r === ""
            ? null
            : o("WAWebOrgAdminSearch").createOrgAdminPrefixSearch(r),
        )
      );
    }
    function _(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "member" &&
          "member" in e
        ) {
          var t = e.member;
          return o("WAWebOrgAdminPeople").getOrgAdminMemberPersonKey(t.lid);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "roster" &&
          "entry" in e
        ) {
          var n = e.entry;
          return o("WAWebOrgAdminPeople").getOrgAdminRosterPersonKey(n.id);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function f(e) {
      return e == null ? null : o("WAWebPhoneUtils").formatPhone(e);
    }
    function g(e, t) {
      return o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(
        (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "member" &&
            "member" in e
          ) {
            var n = e.member;
            return o("WAWebOrgAdminPersonName").getOrgAdminPersonName(
              n,
              t.get(n.lid),
            );
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "roster" &&
            "entry" in e
          ) {
            var r = e.entry;
            return o("WAWebOrgAdminPersonName").getOrgAdminPersonName(null, r);
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(e),
      );
    }
    function h(e, t, n) {
      if (t === "name") return g(e, n.rosterDetailsByMemberLID);
      var r = C(e, n);
      return t === "phone"
        ? r.phoneNumber
        : t === "email"
          ? r.email
          : t === "member_tag"
            ? r.memberTag
            : t === "secondary_member_tag"
              ? r.secondaryMemberTag
              : t === "status"
                ? r.status
                : t === "groups"
                  ? y(r.lid, n.groupsByMemberLID)
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })();
    }
    function y(e, t) {
      var n,
        r =
          e == null
            ? null
            : t == null || (n = t.get(e)) == null
              ? void 0
              : n[0];
      return r == null
        ? null
        : o("WAWebOrgAdminGroupName").getOrgAdminGroupName(r.subject);
    }
    function C(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "member" &&
          "member" in e
        ) {
          var n = e.member;
          return b(n, t.rosterDetailsByMemberLID.get(n.lid));
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "roster" &&
          "entry" in e
        ) {
          var r = e.entry;
          return {
            email: r.emailAddress,
            lid: r.memberLID,
            memberTag: r.memberTag,
            phoneNumber: r.phoneNumber,
            secondaryMemberTag: r.secondaryMemberTag,
            status: v(r, t.showInviteStatus),
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function b(e, t) {
      var n = o("WAWebOrgAdminPeople").getOrgAdminMemberPerson(e, t);
      return {
        email: n.emailAddress,
        lid: e.lid,
        memberTag: n.memberTag,
        phoneNumber: n.phoneNumber,
        secondaryMemberTag: n.secondaryMemberTag,
        status: S(e.role),
      };
    }
    function v(t, n) {
      return t.memberLID != null
        ? null
        : (function (t) {
            return t === "invite_expired" ? e : t === "invited" ? s : u;
          })(
            n
              ? o(
                  "WAWebOrgAdminManagedRosterUtils",
                ).getOrgAdminRosterInviteStatus(t)
              : null,
          );
    }
    function S(e) {
      return e === "CREATOR" ? m : e === "ADMIN" ? d : c;
    }
    ((l.sortOrgAdminPeopleRows = p),
      (l.getOrgAdminPeopleRowKey = _),
      (l.formatOrgAdminPhoneNumber = f),
      (l.getOrgAdminPeopleRowName = g));
  },
  98,
);
