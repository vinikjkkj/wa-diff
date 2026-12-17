__d(
  "WAWebGroupMembershipFormCrypto",
  [
    "WAWebGroupMembershipFormContentAnswersDecoder",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormGemAnswersDecoder",
    "WAWebGroupRootKeyGatingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o(
        "WAWebGroupMembershipFormContentAnswersDecoder",
      ).makeContentGroupMembershipFormAnswersDecoder(
        o("WAWebGroupMembershipFormGemAnswersDecoder")
          .gemGroupMembershipFormAnswersDecoder,
      ),
      s = {
        decode: async function () {
          return o(
            "WAWebGroupMembershipFormDevStore",
          ).getDevMembershipFormDecodeResult();
        },
      };
    function u() {
      return o("WAWebGroupMembershipFormDevStore").isGMFDevMode() ? s : e;
    }
    function c() {
      return (
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() &&
        o("WAWebGroupMembershipFormGating").isGroupMembershipFormGemEnabled()
      );
    }
    ((l.getGroupMembershipFormAnswersDecoder = u),
      (l.canPrepareMembershipFormKeyForGroupCreation = c));
  },
  98,
);
