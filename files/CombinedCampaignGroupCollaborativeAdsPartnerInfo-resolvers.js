__d(
  "CombinedCampaignGroupCollaborativeAdsPartnerInfo-resolvers",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      return e.merchant_partner_business_id;
    }
    function l(e) {
      return e == null ? void 0 : e.producer_dedicated_ad_account_id;
    }
    ((i.override_merchant_partner_business_id = e),
      (i.override_producer_dedicated_ad_account_id = l));
  },
  66,
);
