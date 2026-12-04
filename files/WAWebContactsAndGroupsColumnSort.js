__d(
  "WAWebContactsAndGroupsColumnSort",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      if (e == null || !e.sorts.includes(n)) return null;
      var o = u(e.sorts, t, n, r);
      return {
        isReversed: r != null && t === r,
        onPress: function () {
          o != null && s(o, e.onChange);
        },
      };
    }
    function s(e, t) {
      (o("WAWebContactsAndGroupsLogging").logPeopleAction({
        action: "sort",
        surface: "toolbar",
        target: o("WAWebContactsAndGroupsLogging").getPeopleLogSort(e),
      }),
        t(e));
    }
    function u(e, t, n, r) {
      return t !== n ? n : r != null && e.includes(r) ? r : null;
    }
    ((l.getColumnSort = e), (l.pickContactsAndGroupsSort = s));
  },
  98,
);
