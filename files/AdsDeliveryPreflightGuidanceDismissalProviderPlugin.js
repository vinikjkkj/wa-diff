__d(
  "AdsDeliveryPreflightGuidanceDismissalProviderPlugin",
  ["immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        initialState: {
          dismissedRecommendationsMap: (e = r("immutable")).Map({
            adopt_catalog_to_run_product_centric_ads: e.Set(),
            advantage_device_guidance: e.Set(),
            advantage_plus_catalog_ads_v2: e.Set(),
            advantage_campaign_budget: e.Set(),
            advantage_plus_audience: e.Set(),
            advantage_plus_catalog: e.Set(),
            advantage_plus_creative: e.Set(),
            advantage_plus_placement: e.Set(),
            atleast_six_placements: e.Set(),
            audience_expansion_retargeting: e.Set(),
            catalog_match_rate: e.Set(),
            catalog_match_rate_l3: e.Set(),
            cbo2_advantage_campaign_budget: e.Set(),
            creative_limited: e.Set(),
            ig_surfaces_manual_placements: e.Set(),
            landing_page_view_optimization_goal: e.Set(),
            lead_ads: e.Set(),
            mixed_formats: e.Set(),
            mobile_first_creative_gbg: e.Set(),
            mobile_first_creative_sbg: e.Set(),
            offsite_conversion: e.Set(),
            omni_optimization: e.Set(),
            placements_bundle: e.Set(),
            reels_performant_creative: e.Set(),
            shops_ads_saoff: e.Set(),
            promo_ads_upsell_guidance: e.Set(),
            upsell_soft_opt_out_to_non_aplus_p: e.Set(),
          }),
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
