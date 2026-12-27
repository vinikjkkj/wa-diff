__d(
  "shouldForceCompleteTraceOnReauth",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set([
        "bai_permissions.bulk_assign_user_to_asset_flow.assign",
        "bai_permissions.invite_flow.submit",
        "bai_permissions.review_business_user_invitation_request_flow.approve",
        "bai_permissions.review_business_user_invitation_request_flow.decline",
        "bai_permissions.share_asset_to_partner_flow.assign",
        "bai_permissions.update_user_permission_on_asset_flow.save",
        "bizkit.ad_account_claim.commit",
        "bizkit.ad_account_create.commit",
        "bizkit.create_page.commit_creation",
        "bizkit.page_claim.commit",
      ]),
      l = ["bai_permissions.share_asset_to_partner."];
    function s(t) {
      if (t == null) return !1;
      var n = t;
      return (
        e.has(n) ||
        l.some(function (e) {
          return n.startsWith(e);
        })
      );
    }
    i.default = s;
  },
  66,
);
