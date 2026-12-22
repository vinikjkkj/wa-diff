__d(
  "WAWebContactsAndGroupsSelectFirst",
  [
    "WAWebABProps",
    "WAWebContactsAndGroupsGatingUtils",
    "WAWebContactsAndGroupsViewPrefs",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.isSelecting && (e.selected.size > 0 || !s());
    }
    function s() {
      return (
        o("WAWebContactsAndGroupsGatingUtils").isContactsAndGroupsEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_select_first",
        )
      );
    }
    function u(e, t, n) {
      if (e == null || !e.isResting || !n) return e;
      var r = o("WAWebContactsAndGroupsViewPrefs").getContactsAndGroupsView(
        o("WAWebContactsAndGroupsViewPrefs").getSavedContactsAndGroupsViews(),
        { id: t, kind: "contacts" },
      );
      return r === "grid"
        ? babelHelpers.extends({}, e, { isResting: !1, isSelecting: !1 })
        : e;
    }
    ((l.hasContactSelectionStarted = e),
      (l.isSelectFirstOn = s),
      (l.getShownContactSelection = u));
  },
  98,
);
