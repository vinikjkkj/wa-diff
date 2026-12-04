__d(
  "WAWebContactsAndGroupsRowLogging",
  [
    "WAWebContactsAndGroupsAllSessions",
    "WAWebContactsAndGroupsCommunitiesSessions",
    "WAWebContactsAndGroupsContactsSessions",
    "WAWebContactsAndGroupsGroupsTableSessions",
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsOutcomeWatch",
    "WAWebContactsAndGroupsTabSession",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return {
        position: e,
        surface: "contacts",
        target: t ? "contact" : "unsaved_contact",
      };
    }
    function s(e) {
      return { position: e, surface: "contacts", target: "me" };
    }
    function u(e, t) {
      return {
        position: e,
        surface: "groups",
        target: t ? "community" : "group",
      };
    }
    function c(e, t) {
      e != null && o("WAWebContactsAndGroupsLogging").logPeopleAction(p(e, t));
    }
    function d(e, t, n) {
      e != null &&
        o("WAWebContactsAndGroupsOutcomeWatch").watchPeopleOutcome(p(e, t), n);
    }
    function m(e, t) {
      e != null &&
        o("WAWebContactsAndGroupsLogging").logPeopleActions(
          t.map(function (t) {
            return p(e, t);
          }),
        );
    }
    function p(e, t) {
      return {
        action: t,
        isSearch: _().trim() !== "",
        position: e.position,
        surface: e.surface,
        target: e.target,
      };
    }
    function _() {
      return (function (e) {
        if (e === "all")
          return o("WAWebContactsAndGroupsAllSessions").allQuerySession.get();
        if (e === "contacts")
          return o(
            "WAWebContactsAndGroupsContactsSessions",
          ).contactsQuerySession.get();
        if (e === "groups")
          return o(
            "WAWebContactsAndGroupsGroupsTableSessions",
          ).groupsTableQuerySession.get();
        if (e === "communities")
          return o(
            "WAWebContactsAndGroupsCommunitiesSessions",
          ).communitiesQuerySession.get();
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(
        o("WAWebContactsAndGroupsTabSession").contactsAndGroupsTabSession.get(),
      );
    }
    ((l.getContactRowLog = e),
      (l.getMeRowLog = s),
      (l.getGroupRowLog = u),
      (l.logPeopleRowAction = c),
      (l.watchPeopleRowOutcome = d),
      (l.logPeopleRowActions = m));
  },
  98,
);
