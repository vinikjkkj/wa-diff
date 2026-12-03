__d(
  "WAWebContactsAndGroupsViewPrefs",
  ["WAWebABProps", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = "WAContactsAndGroupsViews";
    function s(e, t) {
      var n;
      return (n = e[m(t)]) != null ? n : d(t.kind);
    }
    function u() {
      var t = r("WAWebUserPrefsStore").getUser(e);
      if (t == null || typeof t != "object") return {};
      var n = {};
      return (
        Object.entries(t).forEach(function (e) {
          var t = e[0],
            r = e[1];
          (r === "grid" || r === "list") && (n[t] = r);
        }),
        n
      );
    }
    function c(t, n) {
      var o,
        a = babelHelpers.extends({}, u(), ((o = {}), (o[m(t)] = n), o));
      return (r("WAWebUserPrefsStore").setUser(e, a), a);
    }
    function d(e) {
      return e === "all"
        ? o("WAWebABProps").getABPropConfigValue(
            "web_contacts_and_groups_default_grid_view",
          )
          ? "grid"
          : "list"
        : e === "communities" || e === "contacts" || e === "groups"
          ? "list"
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function m(e) {
      return e.kind + ":" + e.id;
    }
    ((l.getContactsAndGroupsView = s),
      (l.getSavedContactsAndGroupsViews = u),
      (l.saveContactsAndGroupsView = c));
  },
  98,
);
