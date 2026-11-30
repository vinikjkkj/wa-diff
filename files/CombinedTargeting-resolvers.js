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
      return e.engagement_specs;
    }
    function j(e) {
      return e.ethnic_affinity;
    }
    function K(e) {
      return e.exclude_reached_since;
    }
    function Q(e) {
      return e.excluded_brand_safety_content_types;
    }
    function X(e) {
      return e.excluded_custom_audiences;
    }
    function Y(e) {
      return e.excluded_dynamic_audience_ids;
    }
    function J(e) {
      return e.excluded_engagement_specs;
    }
    function Z(e) {
      return e.excluded_geo_locations;
    }
    function ee(e) {
      return e.excluded_mobile_device_model;
    }
    function te(e) {
      return e.excluded_product_audience_specs;
    }
    function ne(e) {
      return e.excluded_publisher_categories;
    }
    function re(e) {
      return e.excluded_publisher_list_ids;
    }
    function oe(e) {
      return e.excluded_user_device;
    }
    function ae(e) {
      var t = e.exclusions
        ? babelHelpers.extends({ type: "EXCLUDE_ANY" }, e.exclusions)
        : null;
      return t;
    }
    function ie(e) {
      return e.family_statuses;
    }
    function le(e) {
      return e.fb_deal_id;
    }
    function se(e) {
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
    function ue(e) {
      return e.follow_profiles_negative;
    }
    function ce(e) {
      return e.follow_profiles;
    }
    function de(e) {
      return e.gatekeepers;
    }
    function me(e) {
      return e.genders;
    }
    function pe(e) {
      return e.generation;
    }
    function _e(e) {
      return e.home_ownership;
    }
    function fe(e) {
      return e.home_type;
    }
    function ge(e) {
      return e.home_value;
    }
    function he(e) {
      return e.household_composition;
    }
    function ye(e) {
      return e.income;
    }
    function Ce(e) {
      return e.industries;
    }
    function be(e) {
      return e.instream_video_skippable_excluded;
    }
    function ve(e) {
      return e.interested_in;
    }
    function Se(e) {
      return e.interests;
    }
    function Re(e) {
      return e.is_whatsapp_destination_ad;
    }
    function Le(e) {
      return e.keywords;
    }
    function Ee(e) {
      return e.life_events;
    }
    function ke(e) {
      return e.marketing_message_channels;
    }
    function Ie(e) {
      return e.moms;
    }
    function Te(e) {
      return e.net_worth;
    }
    function De(e) {
      return e.oculus_positions;
    }
    function xe(e) {
      return e.office_type;
    }
    function $e(e) {
      return e.place_page_set_ids;
    }
    function Pe(e) {
      return e.political_views;
    }
    function Ne(e) {
      return e.politics;
    }
    function Me(e) {
      return e.product_audience_specs;
    }
    function we(e) {
      return e.prospecting_audience;
    }
    function Ae(e) {
      return e.relationship_statuses;
    }
    function Fe(e) {
      return e.subscriber_universe;
    }
    function Oe(e) {
      return e.tafe_ca_mitigation_strategy;
    }
    function Be(e) {
      return e.targeting_automation;
    }
    function We(e) {
      return e.targeting_relaxation_types;
    }
    function qe(e) {
      return e.threads_positions;
    }
    function Ue(e) {
      return e.streaming_services_positions;
    }
    function Ve(e) {
      return e.audience_concepts;
    }
    function He(e) {
      return e.hashtag_interactions;
    }
    function Ge(e) {
      return e.purchase_intent;
    }
    function ze(e) {
      return e.user_adclusters;
    }
    function je(e) {
      return e.user_device;
    }
    function Ke(e) {
      return e.user_event;
    }
    function Qe(e) {
      return e.user_os;
    }
    function Xe(e) {
      return e.whatsapp_positions;
    }
    function Ye(e) {
      return e.wireless_carrier;
    }
    function Je(e) {
      return e.work_employers;
    }
    function Ze(e) {
      return e.work_positions;
    }
    function et(e) {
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
      (l.engagement_specs = z),
      (l.ethnic_affinity = j),
      (l.exclude_reached_since = K),
      (l.excluded_brand_safety_content_types = Q),
      (l.excluded_custom_audiences = X),
      (l.excluded_dynamic_audience_ids = Y),
      (l.excluded_engagement_specs = J),
      (l.excluded_geo_locations = Z),
      (l.excluded_mobile_device_model = ee),
      (l.excluded_product_audience_specs = te),
      (l.excluded_publisher_categories = ne),
      (l.excluded_publisher_list_ids = re),
      (l.excluded_user_device = oe),
      (l.exclusions = ae),
      (l.family_statuses = ie),
      (l.fb_deal_id = le),
      (l.flexible_spec = se),
      (l.follow_profiles_negative = ue),
      (l.follow_profiles = ce),
      (l.gatekeepers = de),
      (l.genders = me),
      (l.generation = pe),
      (l.home_ownership = _e),
      (l.home_type = fe),
      (l.home_value = ge),
      (l.household_composition = he),
      (l.income = ye),
      (l.industries = Ce),
      (l.instream_video_skippable_excluded = be),
      (l.interested_in = ve),
      (l.interests = Se),
      (l.is_whatsapp_destination_ad = Re),
      (l.keywords = Le),
      (l.life_events = Ee),
      (l.marketing_message_channels = ke),
      (l.moms = Ie),
      (l.net_worth = Te),
      (l.oculus_positions = De),
      (l.office_type = xe),
      (l.place_page_set_ids = $e),
      (l.political_views = Pe),
      (l.politics = Ne),
      (l.product_audience_specs = Me),
      (l.prospecting_audience = we),
      (l.relationship_statuses = Ae),
      (l.subscriber_universe = Fe),
      (l.tafe_ca_mitigation_strategy = Oe),
      (l.targeting_automation = Be),
      (l.targeting_relaxation_types = We),
      (l.threads_positions = qe),
      (l.streaming_services_positions = Ue),
      (l.audience_concepts = Ve),
      (l.hashtag_interactions = He),
      (l.purchase_intent = Ge),
      (l.user_adclusters = ze),
      (l.user_device = je),
      (l.user_event = Ke),
      (l.user_os = Qe),
      (l.whatsapp_positions = Xe),
      (l.wireless_carrier = Ye),
      (l.work_employers = Je),
      (l.work_positions = Ze),
      (l.zips = et));
  },
  98,
);
