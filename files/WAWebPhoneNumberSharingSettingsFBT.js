__d(
  "WAWebPhoneNumberSharingSettingsFBT",
  ["fbt", "WAWebPrivacySettingsFBT"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c(e) {
      return e === "all"
        ? s._(/*BTDS*/ "")
        : e === "contacts"
          ? s._(/*BTDS*/ "")
          : e === "contact_blacklist"
            ? s._(/*BTDS*/ "")
            : e === "none"
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function d(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    function m(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "count")]);
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      return e === "none" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    ((l.phoneNumberSharingContactExcludedCount = o(
      "WAWebPrivacySettingsFBT",
    ).privacyContactsExcludedCount),
      (l.phoneNumberSharingTitle = e),
      (l.phoneNumberSharingReadOnlySubtitle = u),
      (l.phoneNumberSharingModeLabel = c),
      (l.phoneNumberSharingIncludedCount = d),
      (l.phoneNumberSharingExcludedCount = m),
      (l.phoneNumberSharingDenyListLabel = p),
      (l.phoneNumberSharingAllowListLabel = _));
  },
  226,
);
