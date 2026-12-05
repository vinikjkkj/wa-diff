__d(
  "WAWebContactsAndGroupsSelectionBarLogging",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "select_row",
        itemCount: t,
        surface: "toolbar",
        target: e,
      });
    }
    function s(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "select_cancel",
        itemCount: t,
        surface: "toolbar",
        target: e,
      });
    }
    function u(e, t) {
      o("WAWebContactsAndGroupsLogging").logPeopleOutcome({
        action: "select_cancel",
        itemCount: t,
        surface: "toolbar",
        target: e,
      });
    }
    function c(e, t, n, r) {
      o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
        {
          action: "added_to_group",
          errorCode: t.errorCode,
          failedCount: t.failedCount,
          isSuccessful: t.failedCount === 0,
          itemCount: e,
          surface: n,
          target: "contacts",
        },
        r,
      );
    }
    function d(e, t, n, r) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: e,
        errorCode: r == null ? void 0 : r.errorCode,
        failedCount: r == null ? void 0 : r.failedCount,
        isSuccessful: r != null ? r.failedCount === 0 : null,
        itemCount: n,
        surface: "selection_bar",
        target: t,
      });
    }
    ((l.logSelectionFirstTick = e),
      (l.logSelectionCancel = s),
      (l.logSelectionLeft = u),
      (l.logAddedToGroups = c),
      (l.logSelectionBarAction = d));
  },
  98,
);
