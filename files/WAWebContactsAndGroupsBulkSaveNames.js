__d(
  "WAWebContactsAndGroupsBulkSaveNames",
  [
    "WAWebContactGetters",
    "WAWebFrontendContactGetters",
    "WAWebGroupBulkAddContactsEligibility",
    "WAWebUserUtils",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        o("WAWebGroupBulkAddContactsEligibility").isBulkAddEligibleContact(e) ||
        (u(e) && c(e))
      );
    }
    function s(e, t) {
      var n = o("WAWebGroupBulkAddContactsEligibility").getBulkAddContactName(
        e,
        t,
      );
      if (n !== "") return n;
      var a = o("WAWebContactGetters").getVerifiedName(e);
      return r("isStringNullOrEmpty")(a) ? "" : a;
    }
    function u(e) {
      return (
        o("WAWebContactGetters").getIsBusiness(e) &&
        r("isStringNullOrEmpty")(e.pushname) &&
        !r("isStringNullOrEmpty")(o("WAWebContactGetters").getVerifiedName(e))
      );
    }
    function c(e) {
      var t;
      return (
        !o("WAWebUserUtils").isMeAccount(e.id) &&
        !o("WAWebFrontendContactGetters").getIsMyContact(e) &&
        !o("WAWebFrontendContactGetters").getIsContactBlocked(e) &&
        ((t = o("WAWebGroupBulkAddContactsEligibility").getBulkAddSaveTarget(
          e,
        )) == null
          ? void 0
          : t.type) === "phone_number"
      );
    }
    ((l.isContactsAndGroupsBulkSaveEligible = e),
      (l.getContactsAndGroupsBulkSaveName = s),
      (l.isUnnamedBusiness = u));
  },
  98,
);
