__d(
  "WAWebGroupMembershipFormGemSupport",
  ["WAWebGroupMembershipFormCryptoLanded", "WAWebGroupMembershipFormGating"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return s();
    }
    function s() {
      return (
        o(
          "WAWebGroupMembershipFormCryptoLanded",
        ).isWebGroupMembershipFormCryptoLanded() &&
        o("WAWebGroupMembershipFormGating").isGroupEncKeyEnabled() &&
        o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled()
      );
    }
    function u() {
      return (
        o(
          "WAWebGroupMembershipFormCryptoLanded",
        ).isWebGroupMembershipFormCryptoLanded() &&
        o("WAWebGroupMembershipFormGating").isGroupEncKeyEnabled()
      );
    }
    ((l.canSubmitGroupMembershipFormAnswers = e),
      (l.canWebEncryptGroupMembershipFormAnswers = s),
      (l.canWebDecryptGroupMembershipFormAnswers = u));
  },
  98,
);
