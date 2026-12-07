__d(
  "WAWebGroupAdminHubHomePeopleFilter",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    var e = ["contacts", "non_contacts", "in_your_groups"];
    function u(e, t) {
      return t === "contacts"
        ? e.isSavedContact
        : t === "non_contacts"
          ? !e.isSavedContact
          : t === "in_your_groups"
            ? e.groupIds.size > 0
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function c(e) {
      return e === "contacts"
        ? "contacts"
        : e === "non_contacts"
          ? "non_contacts"
          : "everyone";
    }
    function d(e) {
      return e === "contacts"
        ? s._(/*BTDS*/ "")
        : e === "non_contacts"
          ? s._(/*BTDS*/ "")
          : e === "in_your_groups"
            ? s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    ((l.HOME_PEOPLE_FILTERS = e),
      (l.matchesHomePeopleFilter = u),
      (l.getInitialPeopleStatus = c),
      (l.getHomePeopleFilterLabel = d));
  },
  226,
);
