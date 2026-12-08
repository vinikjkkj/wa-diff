__d(
  "WAWebGroupAdminHubSavePeopleContactsAction",
  [
    "WAWebABProps",
    "WAWebContactCollection",
    "WAWebContactManagementGating",
    "WAWebContactsAndGroupsSaveContactsAction",
    "WAWebGroupBulkAddContactsEligibility",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      if (e.isSavedContact) return !1;
      var t = o("WAWebContactCollection").ContactCollection.get(e.wid);
      return (
        t != null &&
        o("WAWebGroupBulkAddContactsEligibility").isBulkAddEligibleContact(t)
      );
    }
    function s(e) {
      var t = [];
      for (var n of e)
        if (!n.isSavedContact) {
          var r = o("WAWebContactCollection").ContactCollection.get(n.wid);
          r != null &&
            o("WAWebGroupBulkAddContactsEligibility").isBulkAddEligibleContact(
              r,
            ) &&
            t.push(r);
        }
      return t;
    }
    function u(e, t) {
      var n, a, i;
      if (
        (t === void 0 && (t = {}),
        !o("WAWebABProps").getABPropConfigValue("web_admin_hub") ||
          !o("WAWebContactManagementGating").contactManagementEnabled())
      )
        return !1;
      var l = s(e);
      return l.length === 0
        ? !1
        : (o(
            "WAWebContactsAndGroupsSaveContactsAction",
          ).saveContactsFromContactsAndGroups(
            l,
            (n = t.onSaved) != null ? n : r("WAWebNoop"),
            (a = t.onNothingSaved) != null ? a : r("WAWebNoop"),
            (i = t.onDismissed) != null ? i : r("WAWebNoop"),
          ),
          !0);
    }
    ((l.isPersonBulkAddEligible = e),
      (l.getEligiblePeopleContacts = s),
      (l.savePeopleContactsFromAdminHub = u));
  },
  98,
);
