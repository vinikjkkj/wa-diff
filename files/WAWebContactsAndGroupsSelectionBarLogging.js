__d(
  "WAWebContactsAndGroupsSelectionBarLogging",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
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
    l.logSelectionBarAction = e;
  },
  98,
);
