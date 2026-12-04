__d(
  "WAWebContactsAndGroupsSelectFirst",
  [
    "WAWebABProps",
    "WAWebContactsAndGroupsGatingUtils",
    "WAWebContactsAndGroupsViewPrefs",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebContactsAndGroupsGatingUtils").isContactsAndGroupsEnabled() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_select_first",
        )
      );
    }
    function s(e, t) {
      if (e == null || !e.isResting) return e;
      var n = o("WAWebContactsAndGroupsViewPrefs").getContactsAndGroupsView(
        o("WAWebContactsAndGroupsViewPrefs").getSavedContactsAndGroupsViews(),
        { id: t, kind: "contacts" },
      );
      return n === "grid"
        ? babelHelpers.extends({}, e, { isResting: !1, isSelecting: !1 })
        : e;
    }
    ((l.isSelectFirstOn = e), (l.getShownContactSelection = s));
  },
  98,
);
