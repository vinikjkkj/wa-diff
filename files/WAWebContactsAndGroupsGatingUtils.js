__d(
  "WAWebContactsAndGroupsGatingUtils",
  ["WAWebABProps", "WAWebContactManagementGating", "gkx"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        r("gkx")("27693") ||
        o("WAWebABProps").getABPropConfigValue(
          "web_contacts_and_groups_enabled",
        ) === !0
      );
    }
    function s() {
      return r("gkx")("4555");
    }
    function u() {
      return (
        e() && o("WAWebContactManagementGating").contactManagementEnabled()
      );
    }
    ((l.isContactsAndGroupsEnabled = e),
      (l.isPeopleInlineChatEnabled = s),
      (l.isContactsAndGroupsBulkSaveEnabled = u));
  },
  98,
);
