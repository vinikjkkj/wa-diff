__d(
  "WAWebContactsAndGroupsSelectFirst",
  ["WAWebABProps", "WAWebContactsAndGroupsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e.isSelecting && (e.selected.size > 0 || !u());
    }
    function s(e) {
      return u() ? e.selected.size > 0 : e.isSelecting;
    }
    function u() {
      return o(
        "WAWebContactsAndGroupsGatingUtils",
      ).isContactsAndGroupsEnabled();
    }
    function c() {
      return (
        o("WAWebContactsAndGroupsGatingUtils").isContactsAndGroupsEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_select_first",
        )
      );
    }
    ((l.hasContactSelectionStarted = e),
      (l.hasGroupSelectionStarted = s),
      (l.areListCheckboxesAlwaysShown = u),
      (l.isSelectFirstOn = c));
  },
  98,
);
