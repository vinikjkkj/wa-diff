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
    function c(e, t) {
      e != null && t != null
        ? u("mixed", e + t)
        : e != null
          ? u("contacts", e)
          : t != null && u("groups", t);
    }
    function d(e, t, n, r) {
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
    function m(e, t, n, r) {
      o("WAWebContactsAndGroupsLogging").logPeopleAction(_(e, t, n, r));
    }
    function p(e, t, n, r) {
      var a = null;
      return {
        onConfirmed: function () {
          ((a = o("WAWebContactsAndGroupsLogging").notePeopleTap()), r());
        },
        onDone: function (i) {
          return o("WAWebContactsAndGroupsLogging").logPeopleOutcome(
            _(e, t, n, i),
            a,
          );
        },
      };
    }
    function _(e, t, n, r) {
      return {
        action: e,
        errorCode: r == null ? void 0 : r.errorCode,
        failedCount: r == null ? void 0 : r.failedCount,
        isSuccessful: r != null ? r.failedCount === 0 : null,
        itemCount: n,
        surface: "selection_bar",
        target: t,
      };
    }
    ((l.logSelectionFirstTick = e),
      (l.logSelectionCancel = s),
      (l.logSelectionLeft = u),
      (l.logSelectionsLeft = c),
      (l.logAddedToGroups = d),
      (l.logSelectionBarAction = m),
      (l.logSelectionBarRun = p));
  },
  98,
);
