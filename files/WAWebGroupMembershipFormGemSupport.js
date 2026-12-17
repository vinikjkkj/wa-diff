__d(
  "WAWebGroupMembershipFormGemSupport",
  [
    "WAWebGroupMembershipFormCryptoLanded",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupRootKeyGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return s();
    }
    function s() {
      return (
        o(
          "WAWebGroupMembershipFormCryptoLanded",
        ).isWebGroupMembershipFormCryptoLanded() &&
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
        o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled()
      );
    }
    function u() {
      return (
        o(
          "WAWebGroupMembershipFormCryptoLanded",
        ).isWebGroupMembershipFormCryptoLanded() &&
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled()
      );
    }
    ((l.canSubmitGroupMembershipFormAnswers = e),
      (l.canWebEncryptGroupMembershipFormAnswers = s),
      (l.canWebDecryptGroupMembershipFormAnswers = u));
  },
  98,
);
