__d(
  "WAWebGroupMembersFilter",
  ["WAWebBoolFunc", "WAWebL10NAccentFold", "WAWebPhoneNumberSearch"],
  function (t, n, r, o, a, i, l) {
    var e = /^~\s*/;
    function s(e, t, n) {
      var r = u(t);
      return e.filter(function (e) {
        return c(e, n) && r(e.contact);
      });
    }
    function u(t) {
      var n = o("WAWebL10NAccentFold").accentFold(t.trim().replace(e, ""));
      if (n === "") return o("WAWebBoolFunc").returnTrue;
      var r = o("WAWebPhoneNumberSearch").numberSearch(n);
      return function (e) {
        return e.searchMatchExact(n, r) != null;
      };
    }
    function c(e, t) {
      return t === "all"
        ? !0
        : t === "admins"
          ? e.isAdmin
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })();
    }
    ((l.filterGroupMembers = s), (l.createContactSearchMatcher = u));
  },
  98,
);
