__d(
  "CombinedTargeting-resolvers",
  ["observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e;
    }
    function s(e) {
      return e.age_max;
    }
    function u(e) {
      return e.age_min;
    }
    function c(e) {
      return e.user_age_unknown;
    }
    function d(e) {
      return e.audience_network_positions;
    }
    function m(e) {
      return e.custom_audiences;
    }
    function p(e) {
      return e.device_platforms;
    }
    function _(e) {
      return e.facebook_positions;
    }
    function f(e) {
      return e.geo_locations;
    }
    function g(e) {
      return (
        r("observeRuntimeType")(
          e,
          "CombinedTargeting-resolvers.instagram_positions.model",
        ),
        e.instagram_positions
      );
    }
    function h(e) {
      return e.locales;
    }
    function y(e) {
      return e.messenger_positions;
    }
    function C(e) {
      return e.publisher_platforms;
    }
    function b(e) {
      return e.targeting_optimization;
    }
    function v(e) {
      return e.adgroup_id;
    }
    function S(e) {
      return e.age_range;
    }
    function R(e) {
      return e.app_install_state;
    }
    function L(e) {
      return e.install_state_application;
    }
    function E(e) {
      return e.behaviors;
    }
    function k(e) {
      return e.brand_safety_content_filter_levels;
    }
    function I(e) {
      return e.catalog_based_targeting;
    }
    function T(e) {
      return e.cities;
    }
    function D(e) {
      return e.college_years;
    }
    function x(e) {
      return e.contextual_targeting_categories;
    }
    function $(e) {
      return e.countries;
    }
    function P(e) {
      return e.country_groups;
    }
    function N(e) {
      return e.direct_install_devices;
    }
    function M(e) {
      return e.dynamic_audience_ids;
    }
    function w(e) {
      return e.education_majors;
    }
    function A(e) {
      return e.education_schools;
    }
    function F(e) {
      return e.education_statuses;
    }
    function O(e) {
      return e.effective_audience_network_positions;
    }
    function B(e) {
      return e.effective_device_platforms;
    }
    function W(e) {
      return e.effective_facebook_positions;
    }
    function q(e) {
      return e.effective_instagram_positions;
    }
    function U(e) {
      return e.effective_messenger_positions;
    }
    function V(e) {
      return e.effective_oculus_positions;
    }
    function H(e) {
      return e.effective_publisher_platforms;
    }
    function G(e) {
      return e.effective_whatsapp_positions;
    }
    function z(e) {
      return e.effective_streaming_services_positions;
    }
    function j(e) {
      return e.engagement_specs;
    }
    function K(e) {
      return e.ethnic_affinity;
    }
    function Q(e) {
      return e.exclude_reached_since;
    }
    function X(e) {
      return e.excluded_brand_safety_content_types;
    }
    function Y(e) {
      return e.excluded_custom_audiences;
    }
    function J(e) {
      return e.excluded_dynamic_audience_ids;
    }
    function Z(e) {
      return e.excluded_engagement_specs;
    }
    function ee(e) {
      return e.excluded_geo_locations;
    }
    function te(e) {
      return e.excluded_mobile_device_model;
    }
    function ne(e) {
      return e.excluded_product_audience_specs;
    }
    function re(e) {
      return e.excluded_publisher_categories;
    }
    function oe(e) {
      return e.excluded_publisher_list_ids;
    }
    function ae(e) {
      return e.excluded_user_device;
    }
    function ie(e) {
      var t = e.exclusions
        ? babelHelpers.extends({ type: "EXCLUDE_ANY" }, e.exclusions)
        : null;
      return t;
    }
    function le(e) {
      return e.family_statuses;
    }
    function se(e) {
      return e.fb_deal_id;
    }
    function ue(e) {
      var t,
        n =
          (t = e.flexible_spec) == null
            ? void 0
            : t.map(function (e) {
                var t = babelHelpers.extends({}, e, { type: "INCLUDE_ANY" });
                return t;
              });
      return n;
    }
    function ce(e) {
      return e.follow_profiles_negative;
    }
    function de(e) {
      return e.follow_profiles;
    }
    function me(e) {
      return e.gatekeepers;
    }
    function pe(e) {
      return e.genders;
    }
    function _e(e) {
      return e.generation;
    }
    function fe(e) {
      return e.home_ownership;
    }
    function ge(e) {
      return e.home_type;
    }
    function he(e) {
      return e.home_value;
    }
    function ye(e) {
      return e.household_composition;
    }
    function Ce(e) {
      return e.income;
    }
    function be(e) {
      return e.industries;
    }
    function ve(e) {
      return e.instream_video_skippable_excluded;
    }
    function Se(e) {
      return e.interested_in;
    }
    function Re(e) {
      return e.interests;
    }
    function Le(e) {
      return e.is_whatsapp_destination_ad;
    }
    function Ee(e) {
      return e.keywords;
    }
    function ke(e) {
      return e.life_events;
    }
    function Ie(e) {
      return e.marketing_message_channels;
    }
    function Te(e) {
      return e.moms;
    }
    function De(e) {
      return e.net_worth;
    }
    function xe(e) {
      return e.oculus_positions;
    }
    function $e(e) {
      return e.office_type;
    }
    function Pe(e) {
      return e.place_page_set_ids;
    }
    function Ne(e) {
      return e.political_views;
    }
    function Me(e) {
      return e.politics;
    }
    function we(e) {
      return e.product_audience_specs;
    }
    function Ae(e) {
      return e.prospecting_audience;
    }
    function Fe(e) {
      return e.relationship_statuses;
    }
    function Oe(e) {
      return e.subscriber_universe;
    }
    function Be(e) {
      return e.tafe_ca_mitigation_strategy;
    }
    function We(e) {
      return e.targeting_automation;
    }
    function qe(e) {
      return e.targeting_relaxation_types;
    }
    function Ue(e) {
      return e.threads_positions;
    }
    function Ve(e) {
      return e.streaming_services_positions;
    }
    function He(e) {
      return e.audience_concepts;
    }
    function Ge(e) {
      return e.hashtag_interactions;
    }
    function ze(e) {
      return e.purchase_intent;
    }
    function je(e) {
      return e.user_adclusters;
    }
    function Ke(e) {
      return e.user_device;
    }
    function Qe(e) {
      return e.user_event;
    }
    function Xe(e) {
      return e.user_os;
    }
    function Ye(e) {
      return e.whatsapp_positions;
    }
    function Je(e) {
      return e.wireless_carrier;
    }
    function Ze(e) {
      return e.work_employers;
    }
    function et(e) {
      return e.work_positions;
    }
    function tt(e) {
      return e.zips;
    }
    ((l.self = e),
      (l.age_max = s),
      (l.age_min = u),
      (l.user_age_unknown = c),
      (l.audience_network_positions = d),
      (l.custom_audiences = m),
      (l.device_platforms = p),
      (l.facebook_positions = _),
      (l.geo_locations = f),
      (l.instagram_positions = g),
      (l.locales = h),
      (l.messenger_positions = y),
      (l.publisher_platforms = C),
      (l.targeting_optimization = b),
      (l.adgroup_id = v),
      (l.age_range = S),
      (l.app_install_state = R),
      (l.install_state_application = L),
      (l.behaviors = E),
      (l.brand_safety_content_filter_levels = k),
      (l.catalog_based_targeting = I),
      (l.cities = T),
      (l.college_years = D),
      (l.contextual_targeting_categories = x),
      (l.countries = $),
      (l.country_groups = P),
      (l.direct_install_devices = N),
      (l.dynamic_audience_ids = M),
      (l.education_majors = w),
      (l.education_schools = A),
      (l.education_statuses = F),
      (l.effective_audience_network_positions = O),
      (l.effective_device_platforms = B),
      (l.effective_facebook_positions = W),
      (l.effective_instagram_positions = q),
      (l.effective_messenger_positions = U),
      (l.effective_oculus_positions = V),
      (l.effective_publisher_platforms = H),
      (l.effective_whatsapp_positions = G),
      (l.effective_streaming_services_positions = z),
      (l.engagement_specs = j),
      (l.ethnic_affinity = K),
      (l.exclude_reached_since = Q),
      (l.excluded_brand_safety_content_types = X),
      (l.excluded_custom_audiences = Y),
      (l.excluded_dynamic_audience_ids = J),
      (l.excluded_engagement_specs = Z),
      (l.excluded_geo_locations = ee),
      (l.excluded_mobile_device_model = te),
      (l.excluded_product_audience_specs = ne),
      (l.excluded_publisher_categories = re),
      (l.excluded_publisher_list_ids = oe),
      (l.excluded_user_device = ae),
      (l.exclusions = ie),
      (l.family_statuses = le),
      (l.fb_deal_id = se),
      (l.flexible_spec = ue),
      (l.follow_profiles_negative = ce),
      (l.follow_profiles = de),
      (l.gatekeepers = me),
      (l.genders = pe),
      (l.generation = _e),
      (l.home_ownership = fe),
      (l.home_type = ge),
      (l.home_value = he),
      (l.household_composition = ye),
      (l.income = Ce),
      (l.industries = be),
      (l.instream_video_skippable_excluded = ve),
      (l.interested_in = Se),
      (l.interests = Re),
      (l.is_whatsapp_destination_ad = Le),
      (l.keywords = Ee),
      (l.life_events = ke),
      (l.marketing_message_channels = Ie),
      (l.moms = Te),
      (l.net_worth = De),
      (l.oculus_positions = xe),
      (l.office_type = $e),
      (l.place_page_set_ids = Pe),
      (l.political_views = Ne),
      (l.politics = Me),
      (l.product_audience_specs = we),
      (l.prospecting_audience = Ae),
      (l.relationship_statuses = Fe),
      (l.subscriber_universe = Oe),
      (l.tafe_ca_mitigation_strategy = Be),
      (l.targeting_automation = We),
      (l.targeting_relaxation_types = qe),
      (l.threads_positions = Ue),
      (l.streaming_services_positions = Ve),
      (l.audience_concepts = He),
      (l.hashtag_interactions = Ge),
      (l.purchase_intent = ze),
      (l.user_adclusters = je),
      (l.user_device = Ke),
      (l.user_event = Qe),
      (l.user_os = Xe),
      (l.whatsapp_positions = Ye),
      (l.wireless_carrier = Je),
      (l.work_employers = Ze),
      (l.work_positions = et),
      (l.zips = tt));
  },
  98,
);
