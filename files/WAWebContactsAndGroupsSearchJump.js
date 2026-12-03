__d(
  "WAWebContactsAndGroupsSearchJump",
  [
    "fbt",
    "WAWebContactsAndGroupsAllSessions",
    "WAWebContactsAndGroupsCommunitiesSessions",
    "WAWebContactsAndGroupsContactsSessions",
    "WAWebContactsAndGroupsGroupsTableSessions",
    "WAWebContactsAndGroupsSession",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      u = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(!1);
    function c(t, n) {
      e: {
        if (t.view === "contacts") {
          o("WAWebContactsAndGroupsContactsSessions").contactsQuerySession.set(
            "",
          );
          break e;
        }
        if (t.view === "groups") {
          o(
            "WAWebContactsAndGroupsGroupsTableSessions",
          ).groupsTableQuerySession.set("");
          break e;
        }
        if (t.view === "communities") {
          o(
            "WAWebContactsAndGroupsCommunitiesSessions",
          ).communitiesQuerySession.set("");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t.view,
        );
      }
      (o("WAWebContactsAndGroupsAllSessions").allQuerySession.set(t.query),
        e.set(t),
        n.onSelect("all"));
    }
    function d(e, t) {
      return t
        .toLocaleLowerCase()
        .startsWith(e.query.trim().toLocaleLowerCase());
    }
    function m(e, t) {
      var n = t.trim().toLocaleLowerCase(),
        r = e.query.trim().toLocaleLowerCase();
      return n.startsWith(r) || r.startsWith(n);
    }
    function p(e, t) {
      return e.filterLabel != null
        ? s._(/*BTDS*/ "", [
            s._param("filter", e.filterLabel),
            s._param("query", t),
          ])
        : e.view === "contacts"
          ? s._(/*BTDS*/ "", [s._param("query", t)])
          : e.view === "groups"
            ? s._(/*BTDS*/ "", [s._param("query", t)])
            : e.view === "communities"
              ? s._(/*BTDS*/ "", [s._param("query", t)])
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e.view,
                  );
                })();
    }
    ((l.searchJumpSession = e),
      (l.searchReturnSession = u),
      (l.jumpSearchToAll = c),
      (l.isSearchJumpShown = d),
      (l.isSearchJumpKept = m),
      (l.getSearchJumpText = p));
  },
  226,
);
