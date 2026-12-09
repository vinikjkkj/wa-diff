__d(
  "WAWebContactsAndGroupsColumnSort",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      if (e == null || !e.sorts.includes(n)) return null;
      var o = c(e.sorts, t, n, r);
      return {
        isReversed: r != null && t === r,
        onPress: function () {
          o != null &&
            u(
              o,
              e.onChange,
              e.getLoggedSort == null ? void 0 : e.getLoggedSort(o),
            );
        },
      };
    }
    function s(e) {
      return e.flatMap(function (e) {
        return e.reverseSort != null ? [e.sort, e.reverseSort] : [e.sort];
      });
    }
    function u(e, t, n) {
      (n === void 0 && (n = e),
        o("WAWebContactsAndGroupsLogging").logPeopleAction({
          action: "sort",
          surface: "toolbar",
          target: o("WAWebContactsAndGroupsLogging").getPeopleLogSort(n),
        }),
        t(e));
    }
    function c(e, t, n, r) {
      return t !== n ? n : r != null && e.includes(r) ? r : null;
    }
    ((l.getColumnSort = e),
      (l.getHeaderSorts = s),
      (l.pickContactsAndGroupsSort = u));
  },
  98,
);
