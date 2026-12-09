__d(
  "WAWebContactsAndGroupsColumnSort",
  ["WAWebContactsAndGroupsLogging"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r, o) {
      var a = function (t) {
          return r === "grid"
            ? t.isListOnly !== !0
            : t.shownFromWidth == null || o == null || o >= t.shownFromWidth;
        },
        i = t.find(function (t) {
          return t.sort === e || t.reverseSort === e;
        });
      return { options: t.filter(a), sort: i == null || a(i) ? e : n };
    }
    function s(e, t, n, r) {
      if (e == null || !e.sorts.includes(n)) return null;
      var o = d(e.sorts, t, n, r);
      return {
        onPress: function () {
          o != null &&
            c(
              o,
              e.onChange,
              e.getLoggedSort == null ? void 0 : e.getLoggedSort(o),
            );
        },
      };
    }
    function u(e) {
      return e.flatMap(function (e) {
        return e.reverseSort != null ? [e.sort, e.reverseSort] : [e.sort];
      });
    }
    function c(e, t, n) {
      (n === void 0 && (n = e),
        o("WAWebContactsAndGroupsLogging").logPeopleAction({
          action: "sort",
          surface: "toolbar",
          target: o("WAWebContactsAndGroupsLogging").getPeopleLogSort(n),
        }),
        t(e));
    }
    function d(e, t, n, r) {
      return t !== n ? n : r != null && e.includes(r) ? r : null;
    }
    ((l.getShownSorts = e),
      (l.getColumnSort = s),
      (l.getHeaderSorts = u),
      (l.pickContactsAndGroupsSort = c));
  },
  98,
);
