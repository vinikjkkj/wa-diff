__d(
  "BizKitSettingsClaimPageInvitePeopleListQuery",
  ["BizKitSettingsClaimPageInvitePeopleListQuery.graphql"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("BizKitSettingsClaimPageInvitePeopleListQuery.graphql"));
    function u(e) {
      var t;
      return (
        ((t = e.page) == null ? void 0 : t.permission_to_claim_to_business) ===
        "REJECTED"
      );
    }
    ((l.invitePeopleListQuery = s), (l.isPageClaimPermissionRejected = u));
  },
  98,
);
