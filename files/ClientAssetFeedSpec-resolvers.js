__d(
  "ClientAssetFeedSpec-resolvers",
  ["observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e;
    }
    function s(e) {
      return e.optimization_type;
    }
    function u(e) {
      return e.overlays;
    }
    function c(e) {
      return e.onsite_destinations;
    }
    function d(e) {
      return e.link_urls;
    }
    function m(e) {
      return e.ad_formats;
    }
    function p(e) {
      return e.asset_customization_rules;
    }
    function _(e) {
      return e.autotranslate;
    }
    function f(e) {
      return e.audios;
    }
    function g(e) {
      return e.bodies;
    }
    function h(e) {
      return e.bodies;
    }
    function y(e) {
      return e.carousels;
    }
    function C(e) {
      return e.call_to_actions;
    }
    function b(e) {
      return e.call_to_action_types;
    }
    function v(e) {
      return e.captions;
    }
    function S(e) {
      return e.descriptions;
    }
    function R(e) {
      return e.descriptions;
    }
    function L(e) {
      return e.groups;
    }
    function E(e) {
      return e.images;
    }
    function k(e) {
      return e.images;
    }
    function I(e) {
      return e.message_extensions;
    }
    function T(e) {
      return e.posts;
    }
    function D(e) {
      return e.product_discount_id;
    }
    function x(e) {
      return e.target_rules;
    }
    function $(e) {
      return e.target_rules;
    }
    function P(e) {
      return e.titles;
    }
    function N(e) {
      return e.videos;
    }
    function M(e) {
      return e.videos;
    }
    function w(e) {
      return e.phone_data_ids;
    }
    function A(e) {
      return e.additional_data;
    }
    function F(e) {
      return e.shops_bundle;
    }
    function O(e) {
      return e.reasons_to_shop;
    }
    function B(e) {
      return e.badge_sets;
    }
    function W(e) {
      return e.additional_image_index;
    }
    function q(e) {
      return e.collection_thumbnails;
    }
    function U(e) {
      return e.post_click_configuration;
    }
    function V(e) {
      return e.retailer_item_ids;
    }
    function H(e) {
      return e.app_product_page_id;
    }
    function G(e) {
      return e.promotional_metadata;
    }
    function z(e) {
      return e.promotional_metadata;
    }
    function j(e) {
      return e.web_destination_spec;
    }
    function K(e) {
      return e.call_ads_configuration;
    }
    function Q(e) {
      return e.call_ads_configuration;
    }
    function X(e) {
      return e.upcoming_events;
    }
    function Y(e) {
      var t = e.instant_book_configuration;
      return t == null ||
        Object.values(t).every(function (e) {
          return e == null;
        })
        ? null
        : t;
    }
    function J(e) {
      return e.lead_gen_configuration;
    }
    function Z(e) {
      return e.lead_gen_multi_destination;
    }
    function ee(e) {
      return e.f2_md_website_entry_point;
    }
    function te(e) {
      return r("observeRuntimeType")(
        e.upcoming_event_metadata,
        "ClientAssetFeedSpec-resolvers.upcoming_event_metadata.return",
      );
    }
    function ne(e) {
      return (
        r("observeRuntimeType")(
          e,
          "ClientAssetFeedSpec-resolvers.lead_nurture_channels.model",
        ),
        e.lead_nurture_channels
      );
    }
    function re(e) {
      return e.ctwa_consent_data;
    }
    function oe(e) {
      return e.translations;
    }
    ((l.self = e),
      (l.optimization_type = s),
      (l.overlays = u),
      (l.onsite_destinations = c),
      (l.link_urls = d),
      (l.ad_formats = m),
      (l.asset_customization_rules = p),
      (l.autotranslate = _),
      (l.audios = f),
      (l.bodies = g),
      (l.bodies_self = h),
      (l.carousels = y),
      (l.call_to_actions = C),
      (l.call_to_action_types = b),
      (l.captions = v),
      (l.descriptions = S),
      (l.descriptions_self = R),
      (l.groups = L),
      (l.images = E),
      (l.images_self = k),
      (l.message_extensions = I),
      (l.posts = T),
      (l.product_discount_id = D),
      (l.target_rules = x),
      (l.target_rules_self = $),
      (l.titles = P),
      (l.videos = N),
      (l.videos_self = M),
      (l.phone_data_ids = w),
      (l.additional_data = A),
      (l.shops_bundle = F),
      (l.reasons_to_shop = O),
      (l.badge_sets = B),
      (l.additional_image_index = W),
      (l.collection_thumbnails = q),
      (l.post_click_configuration = U),
      (l.retailer_item_ids = V),
      (l.app_product_page_id = H),
      (l.promotional_metadata = G),
      (l.promotional_metadata_self = z),
      (l.web_destination_spec = j),
      (l.call_ads_configuration = K),
      (l.call_ads_configuration_self = Q),
      (l.upcoming_events = X),
      (l.instant_book_configuration = Y),
      (l.lead_gen_configuration = J),
      (l.lead_gen_multi_destination = Z),
      (l.f2_md_website_entry_point = ee),
      (l.upcoming_event_metadata = te),
      (l.lead_nurture_channels = ne),
      (l.ctwa_consent_data = re),
      (l.translations = oe));
  },
  98,
);
