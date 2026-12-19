__d(
  "WAWebContactsAndGroupsRowLogging",
  [
    "WAWebContactsAndGroupsLogging",
    "WAWebContactsAndGroupsOutcomeWatch",
    "WAWebContactsAndGroupsSearchSession",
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
    function c(e, t, n) {
      e != null &&
        o("WAWebContactsAndGroupsLogging").logPeopleAction(_(e, t, n));
    }
    function d(e, t, n) {
      e != null &&
        o("WAWebContactsAndGroupsOutcomeWatch").watchPeopleOutcome(_(e, t), n);
    }
    function m(e, t) {
      e != null &&
        o("WAWebContactsAndGroupsLogging").logPeopleActions(
          t.map(function (t) {
            return _(e, t);
          }),
        );
    }
    function p(e) {
      e != null &&
        o("WAWebContactsAndGroupsLogging").logPeopleAction(
          babelHelpers.extends({}, _(e, "open_common_group"), {
            position: null,
            target: "group",
          }),
        );
    }
    function _(e, t, n) {
      return {
        action: t,
        entryPoint: n,
        isSearch:
          o("WAWebContactsAndGroupsSearchSession")
            .searchQuerySession.get()
            .trim() !== "",
        position: e.position,
        surface: e.surface,
        target: e.target,
      };
    }
    ((l.getContactRowLog = e),
      (l.getMeRowLog = s),
      (l.getGroupRowLog = u),
      (l.logPeopleRowAction = c),
      (l.watchPeopleRowOutcome = d),
      (l.logPeopleRowActions = m),
      (l.logPeopleCommonGroupOpen = p));
  },
  98,
);
