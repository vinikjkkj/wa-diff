__d(
  "CombinedCampaignPromotedObject-resolvers",
  ["observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e;
    }
    function s(e) {
      return e.offer_id;
    }
    function u(e) {
      return e.object_store_url;
    }
    function c(e) {
      return e.object_store_urls;
    }
    function d(e) {
      return e.offline_conversion_data_set_id;
    }
    function m(e) {
      return e.page_id;
    }
    function p(e) {
      return e.product_set_id;
    }
    function _(e) {
      return e.optimization_product_set_id;
    }
    function f(e) {
      return e.product_set_optimization;
    }
    function g(e) {
      return e.page_id == null ? null : { id: String(e.page_id) };
    }
    function h(e) {
      return e.place_page_set_id;
    }
    function y(e) {
      return e.application_id;
    }
    function C(e) {
      return e.boosted_product_set_id;
    }
    function b(e) {
      return e.smart_pse_enabled;
    }
    function v(e) {
      return e.smart_pse_setting;
    }
    function S(e) {
      return e.pixel_id;
    }
    function R(e) {
      return e.custom_attribution_source_ids;
    }
    function L(e) {
      return e.dataset_split_specs;
    }
    function E(e) {
      return e.custom_conversion_id;
    }
    function k(e) {
      return e.omnichannel_object;
    }
    function I(e) {
      return e.variation;
    }
    function T(e) {
      return e.custom_event_type;
    }
    function D(e) {
      return e.value_semantic_type;
    }
    function x(e) {
      return e.product_catalog_id != null
        ? { id: String(e.product_catalog_id) }
        : null;
    }
    function $(e) {
      return e.ad_account_id;
    }
    function P(e) {
      return e.custom_event_str;
    }
    function N(e) {
      return e.digital_store_object_id;
    }
    function M(e) {
      return e.event_id;
    }
    function w(e) {
      return e.fundraiser_campaign_id;
    }
    function A(e) {
      return e.instagram_actor_id;
    }
    function F(e) {
      return e.instagram_profile_id;
    }
    function O(e) {
      return e.mcme_conversion_id;
    }
    function B(e) {
      return e.mobile_carrier_id;
    }
    function W(e) {
      return e.pixel_aggregation_rule;
    }
    function q(e) {
      return e.pixel_rule;
    }
    function U(e) {
      return e.post_conversions;
    }
    function V(e) {
      return e.product_catalog_id;
    }
    function H(e) {
      return e.product_item_id;
    }
    function G(e) {
      return e.product_sales_channel;
    }
    function z(e) {
      return e.research_poll_id;
    }
    function j(e) {
      return e.retention_days;
    }
    function K(e) {
      return e.whatsapp_business_account_id;
    }
    function Q(e) {
      return e.partner_account_linking_id;
    }
    function X(e) {
      return e.conversion_goal_id;
    }
    function Y(e) {
      return e.offsite_conversion_event_id;
    }
    function J(e) {
      return e.whats_app_business_asset_id;
    }
    function Z(e) {
      return e.page_whatsapp_number_id;
    }
    function ee(e) {
      return e.page_whatsapp_number_id == null
        ? null
        : { id: e.page_whatsapp_number_id };
    }
    function te(e) {
      return e.whats_app_business_phone_number_id;
    }
    function ne(e) {
      return e.whatsapp_phone_number;
    }
    function re(e) {
      return (
        r("observeRuntimeType")(
          e,
          "CombinedCampaignPromotedObject-resolvers.full_funnel_objective.model",
        ),
        e.full_funnel_objective
      );
    }
    function oe(e) {
      return e.passback_application_id;
    }
    function ae(e) {
      return e.passback_pixel_id;
    }
    function ie(e) {
      return e.multi_event_product;
    }
    function le(e) {
      return e.lead_ads_offsite_conversion_type;
    }
    function se(e) {
      return e.lead_ads_form_event_source_type;
    }
    function ue(e) {
      return e.ads_signal_source_type;
    }
    function ce(e) {
      return e.lead_ads_follow_up_event;
    }
    ((l.self = e),
      (l.offer_id = s),
      (l.object_store_url = u),
      (l.object_store_urls = c),
      (l.offline_conversion_data_set_id = d),
      (l.page_id = m),
      (l.product_set_id = p),
      (l.optimization_product_set_id = _),
      (l.product_set_optimization = f),
      (l.page = g),
      (l.place_page_set_id = h),
      (l.application_id = y),
      (l.boosted_product_set_id = C),
      (l.smart_pse_enabled = b),
      (l.smart_pse_setting = v),
      (l.pixel_id = S),
      (l.custom_attribution_source_ids = R),
      (l.dataset_split_specs = L),
      (l.custom_conversion_id = E),
      (l.omnichannel_object = k),
      (l.variation = I),
      (l.custom_event_type = T),
      (l.value_semantic_type = D),
      (l.product_catalog = x),
      (l.ad_account_id = $),
      (l.custom_event_str = P),
      (l.digital_store_object_id = N),
      (l.event_id = M),
      (l.fundraiser_campaign_id = w),
      (l.instagram_actor_id = A),
      (l.instagram_profile_id = F),
      (l.mcme_conversion_id = O),
      (l.mobile_carrier_id = B),
      (l.pixel_aggregation_rule = W),
      (l.pixel_rule = q),
      (l.post_conversions = U),
      (l.product_catalog_id = V),
      (l.product_item_id = H),
      (l.product_sales_channel = G),
      (l.research_poll_id = z),
      (l.retention_days = j),
      (l.whatsapp_business_account_id = K),
      (l.partner_account_linking_id = Q),
      (l.conversion_goal_id = X),
      (l.offsite_conversion_event_id = Y),
      (l.whats_app_business_asset_id = J),
      (l.page_whatsapp_number_id = Z),
      (l.page_whatsapp_number = ee),
      (l.whats_app_business_phone_number_id = te),
      (l.whatsapp_phone_number = ne),
      (l.full_funnel_objective = re),
      (l.passback_application_id = oe),
      (l.passback_pixel_id = ae),
      (l.multi_event_product = ie),
      (l.lead_ads_offsite_conversion_type = le),
      (l.lead_ads_form_event_source_type = se),
      (l.ads_signal_source_type = ue),
      (l.lead_ads_follow_up_event = ce));
  },
  98,
);
