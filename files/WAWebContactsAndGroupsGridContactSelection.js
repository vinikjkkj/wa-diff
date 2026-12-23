__d(
  "WAWebContactsAndGroupsGridContactSelection",
  [
    "WAWebContactsAndGroupsSelectFirst",
    "WAWebContactsAndGroupsSelectionBarLogging",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    var e = [],
      s = [],
      u = new Set();
    function c(e, t, n, r) {
      var o,
        a,
        i = r == null ? void 0 : r.groupSelection,
        l =
          ((o = e == null ? void 0 : e.selected.size) != null ? o : 0) +
          ((a = i == null ? void 0 : i.selected.size) != null ? a : 0),
        s =
          (t === "grid" && (n || l > 0)) ||
          ((r == null ? void 0 : r.keepsBarOutsideGrid) === !0 && g(e, i)),
        u = s ? d(e, i) : null;
      return {
        gridSelection: u,
        isStarted: (u == null ? void 0 : u.isStarted) === !0,
      };
    }
    function d(e, t) {
      var n;
      if (e == null) return null;
      var r = f(e),
        o = (n = t == null ? void 0 : t.selected.size) != null ? n : 0;
      return {
        isStarted: g(e, t),
        onToggle: function (n) {
          return h(e, n.id, o);
        },
        onToggleGroup:
          t == null
            ? null
            : function (e) {
                return y(t, e, r);
              },
        selected: e.selected,
        selectedGroups: t == null ? void 0 : t.selected,
      };
    }
    function m(e) {
      return e == null
        ? null
        : {
            isStarted: g(null, e),
            onToggle: r("WAWebNoop"),
            onToggleGroup: function (n) {
              return y(e, n, 0);
            },
            selected: u,
            selectedGroups: e.selected,
          };
    }
    function p(e, t) {
      (o("WAWebContactsAndGroupsSelectFirst").areListCheckboxesAlwaysShown()
        ? e.updateSelected(Array.from(e.selected), !1)
        : e.dismiss(),
        t.clear());
    }
    function _(e, t, n, r, o) {
      if (
        (o &&
          n.length > 0 &&
          e.selected.size === 0 &&
          !e.isSelecting &&
          e.startSelecting(),
        e.updateSelected(n, o),
        !(t == null || r.length === 0))
      ) {
        var a = new Set(r);
        !o &&
        Array.from(t.selected).every(function (e) {
          return a.has(e);
        })
          ? t.clear()
          : t.updateSelected(r, o);
      }
    }
    function f(e) {
      return e != null &&
        o("WAWebContactsAndGroupsSelectFirst").hasContactSelectionStarted(e)
        ? e.selected.size
        : 0;
    }
    function g(e, t) {
      var n;
      return (
        (e != null &&
          o("WAWebContactsAndGroupsSelectFirst").hasContactSelectionStarted(
            e,
          )) ||
        ((n = t == null ? void 0 : t.selected.size) != null ? n : 0) > 0
      );
    }
    function h(t, n, r) {
      var a = t.selected,
        i = a.has(n),
        l = a.size === 1 && i;
      (a.size === 0 && !t.isSelecting && t.startSelecting(),
        r > 0 ? t.updateSelected([n], !i) : t.toggle(n, e, !1),
        l &&
          (r === 0 &&
            o("WAWebContactsAndGroupsSelectionBarLogging").logSelectionCancel(
              "contacts",
              1,
            ),
          o(
            "WAWebContactsAndGroupsSelectFirst",
          ).areListCheckboxesAlwaysShown() || t.dismiss()));
    }
    function y(e, t, n) {
      var r = e.selected,
        a = r.has(t),
        i = r.size === 1 && a;
      (r.size === 0 &&
        !o(
          "WAWebContactsAndGroupsSelectFirst",
        ).areListCheckboxesAlwaysShown() &&
        e.startSelecting(),
        n > 0 ? e.updateSelected([t], !a) : e.toggle(t, s, !1),
        i &&
          (n === 0 &&
            o("WAWebContactsAndGroupsSelectionBarLogging").logSelectionCancel(
              "groups",
              1,
            ),
          e.clear()));
    }
    ((l.getGridSelectionState = c),
      (l.getGridContactSelection = d),
      (l.getGridGroupSelection = m),
      (l.clearGridSelection = p),
      (l.updateListSelection = _),
      (l.getContactTickCount = f));
  },
  98,
);
