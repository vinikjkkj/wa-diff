__d(
  "ClientAdAccount-resolvers",
  ["AdsAdObjectRelayIDUtils", "AdsDML", "adsUEditorSlowSelectorsLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsDML")
      .Query({ name: i.id, liveResolverDMLQuery: !0 })
      .Derived(function (e) {
        return e.data.L4Account(e.vars.id, function (e) {
          return e;
        });
      });
    function s(t) {
      return t == null
        ? {
            read: function () {
              return null;
            },
            subscribe: function () {
              return function () {};
            },
          }
        : o("AdsDML").subscribeQueryLive(e, { id: t });
    }
    function u(e) {
      return e;
    }
    function c(e) {
      return { id: e.account_id };
    }
    function d(e, t) {
      var n = t.ids.map(function (e) {
        return { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(e) };
      });
      return (
        o("adsUEditorSlowSelectorsLogging").checkAndLogIDsOverfetching(
          n,
          "account_combined_adgroups",
        ),
        n
      );
    }
    function m(e, t) {
      var n = t.ids.map(function (e) {
        return { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(e) };
      });
      return (
        o("adsUEditorSlowSelectorsLogging").checkAndLogIDsOverfetching(
          n,
          "account_combined_campaign_groups",
        ),
        n
      );
    }
    function p(e, t) {
      return t.id == null
        ? null
        : { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(t.id) };
    }
    function _(e, t) {
      return { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(t.id) };
    }
    function f(e, t) {
      var n = t.ids.map(function (e) {
        return { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(e) };
      });
      return (
        o("adsUEditorSlowSelectorsLogging").checkAndLogIDsOverfetching(
          n,
          "account_combined_campaign_groups",
        ),
        n
      );
    }
    function g(e, t) {
      var n = t.ids.map(function (e) {
        return { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(e) };
      });
      return (
        o("adsUEditorSlowSelectorsLogging").checkAndLogIDsOverfetching(
          n,
          "account_combined_campaigns",
        ),
        n
      );
    }
    function h(e) {
      return e.account_id;
    }
    function y(e) {
      return e.account_currency_ratio_to_usd;
    }
    function C(e) {
      return e.account_status;
    }
    function b(e) {
      return e.adtrust_dsl;
    }
    function v(e) {
      return e.archived_adgroup_count;
    }
    function S(e) {
      return e.archived_campaign_count;
    }
    function R(e) {
      return e.archived_campaign_group_count;
    }
    function L(e) {
      return e.attr_window_deprecation_group;
    }
    function E(e) {
      return e.attribution_spec;
    }
    function k(e) {
      return e.passback_attribution_spec;
    }
    function I(e) {
      return e.agency_fee_config;
    }
    function T(e) {
      return e.average_daily_campaign_budget;
    }
    function D(e) {
      return e.average_lifetime_campaign_budget;
    }
    function x(e) {
      return e.average_daily_campaign_group_budget;
    }
    function $(e) {
      return e.average_lifetime_campaign_group_budget;
    }
    function P(e) {
      return e.brand_safety_content_filter_levels;
    }
    function N(e) {
      return e.brand_safety_inherited_content_filter_levels;
    }
    function M(e) {
      return e.brand_safety_excluded_topics;
    }
    function w(e) {
      return e.business;
    }
    function A(e) {
      var t, n;
      return ((t = e.business) == null ? void 0 : t.id) == null
        ? null
        : { id: (n = e.business) == null ? void 0 : n.id };
    }
    function F(e) {
      var t, n;
      return ((t = e.business) == null ? void 0 : t.id) == null
        ? null
        : { id: (n = e.business) == null ? void 0 : n.id };
    }
    function O(e) {
      return e.business_country_code;
    }
    function B(e) {
      return e.business_restriction_reason;
    }
    function W(e) {
      return e.business_verification_status;
    }
    function q(e) {
      return e.businessprojects;
    }
    function U(e) {
      return e.can_bypass_fs_check;
    }
    function V(e) {
      return e.capabilities;
    }
    function H(e) {
      return e.created_time;
    }
    function G(e) {
      return e.currency;
    }
    function z(e) {
      return e.currency;
    }
    function j(e) {
      return e.disable_reason;
    }
    function K(e) {
      return e.default_dsa_beneficiary;
    }
    function Q(e) {
      return e.default_dsa_payor;
    }
    function X(e) {
      return e.default_unified_attribution_spec;
    }
    function Y(e) {
      return e.dynamic_probation_dsl;
    }
    function J(e) {
      return e.end_advertiser_name;
    }
    function Z(e) {
      return e.funding_source;
    }
    function ee(e) {
      return e.flex_single_objective;
    }
    function te(e) {
      return e.__gk_DO_NOT_USE;
    }
    function ne(e) {
      return e.self_resolve_uri;
    }
    function re(e) {
      return e.has_combo_cards_on_file;
    }
    function oe(e) {
      return e.has_migrated_permissions;
    }
    function ae(e) {
      return e.preferred_value_rule_collection;
    }
    function ie(e) {
      return e.value_rules_placement_suggested_spec;
    }
    function le(e) {
      return e.engagement_hub_primary_participant_status;
    }
    function se(e) {
      return e.engagement_hub_primary_participant_business_id;
    }
    function ue(e) {
      return e.engagement_hub_primary_participant_id;
    }
    function ce(e) {
      return e.ads_manager_beta_enrollment_status === !0;
    }
    function de(e) {
      return e.ads_manager_beta_has_opted_out === !0;
    }
    function me(e) {
      return e.ads_manager_beta_ai_recap_visible === !0;
    }
    function pe(e) {
      return e.ads_manager_beta_monitor_agent_visible === !0;
    }
    function _e(e) {
      return e.ads_manager_beta_universal_composer_visible === !0;
    }
    function fe(e) {
      return e.io_number;
    }
    function ge(e) {
      return fe(e);
    }
    function he(e) {
      return e.is_biz_migration_eligible;
    }
    function ye(e) {
      return e.is_business_allowed_to_advertise;
    }
    function Ce(e) {
      return e.is_business_verification_eligible;
    }
    function be(e) {
      return e.is_ctx_advertiser;
    }
    function ve(e) {
      return e.is_mi_billing_info_updated;
    }
    function Se(e) {
      return e.is_new_advertiser;
    }
    function Re(e) {
      return e.is_pinless_debit_eligible;
    }
    function Le(e) {
      return e.is_tax_id_required;
    }
    function Ee(e) {
      return e.is_tier_0;
    }
    function ke(e) {
      return e.is_tier_0_full;
    }
    function Ie(e) {
      return e.is_tier_1;
    }
    function Te(e) {
      return e.is_shopless_awpt_eligible;
    }
    function De(e) {
      return e.is_non_commerce_vertical;
    }
    function xe(e) {
      return e.is_tier_restricted;
    }
    function $e(e) {
      return e.is_user_allowed_to_advertise;
    }
    function Pe(e) {
      return e.line_numbers;
    }
    function Ne(e) {
      return e.min_campaign_group_spend_cap;
    }
    function Me(e) {
      var t;
      return (t = e.max_daily_budget) != null ? t : 0;
    }
    function we(e) {
      return e.min_daily_budget;
    }
    function Ae(e) {
      return e.modeled_reporting_type;
    }
    function Fe(e) {
      return e.moo_default_conversion_bid;
    }
    function Oe(e) {
      return e.name;
    }
    function Be(e) {
      return e.offsite_pixels_tos_accepted;
    }
    function We(e) {
      return e.onbehalf_requests;
    }
    function qe(e) {
      return e.purchase_optimization_eligible_page_id;
    }
    function Ue(e) {
      return e.rf_spec;
    }
    function Ve(e) {
      return e.ctwa_smb_enforcing_days_left;
    }
    function He(e) {
      return e.tax_country;
    }
    function Ge(e) {
      return e.sales_segment_v2;
    }
    function ze(e) {
      return e.segment;
    }
    function je(e) {
      return e.timezone_id;
    }
    function Ke(e) {
      return e.timezone_name;
    }
    function Qe(e) {
      return e.timezone_offset_hours_utc;
    }
    function Xe(e) {
      return e.tos_accepted;
    }
    function Ye(e) {
      return e.user_settings;
    }
    function Je(e) {
      return e.userpermissions;
    }
    function Ze(e) {
      return e.users;
    }
    function et(e) {
      return e.viewable_business;
    }
    function tt(e) {
      return e.ad_account_promotable_objects;
    }
    function nt(e) {
      return e.advertiser_verification_status;
    }
    function rt(e) {
      return e.funding_source_details;
    }
    function ot(e) {
      return e.is_attribution_spec_system_default;
    }
    function at(e) {
      return e.is_prepay_account;
    }
    function it(e) {
      return e.pages_in_authorizations;
    }
    function lt(e) {
      return e.spend_cap;
    }
    function st(e) {
      return e.direct_deals_tos_accepted;
    }
    function ut(e) {
      return e.is_account_spending_on_addressable_eligible_shop_opportunities;
    }
    function ct(e) {
      return e.saip_ad_account_experience_info;
    }
    function dt(e) {
      return e.required_tax_id_type;
    }
    function mt(e) {
      return e.archived_campaign_acount;
    }
    function pt(e) {
      return e.archived_campaign_group_acount;
    }
    function _t(e) {
      return e.suggested_campaign_budget;
    }
    function ft(e) {
      return e.page_authorized_country_for_political_ads;
    }
    function gt(e) {
      return e.hasSuperRead;
    }
    function ht(e, t) {
      return t.ids.map(function (e) {
        return { id: e };
      });
    }
    function yt(e, t) {
      return t.ids.map(function (e) {
        return { id: e };
      });
    }
    function Ct(e, t) {
      return t.ids.map(function (e) {
        return { id: e };
      });
    }
    function bt(e) {
      return e.is_ba_skip_delayed_eligible;
    }
    function vt(e) {
      return e.show_sac_campaign_group_input;
    }
    function St(e) {
      return e.is_closed_by_advertiser_compromise_bot;
    }
    function Rt(e) {
      return e.is_omnichannel_campaign_eligible;
    }
    function Lt(e) {
      return e.is_mm_lite_api_enabled;
    }
    function Et(e) {
      return e.is_wa_lightweight_business;
    }
    function kt(e) {
      return e.is_pageless_ctwa_eligible;
    }
    function It(e) {
      return e.is_youth_ads_pao_basic_advertiser;
    }
    function Tt(e) {
      return e.is_youth_ads_pao_basic_advertiser_announcement_eligible;
    }
    function Dt(e) {
      return e.is_eligible_for_advantage_plus_creative_regulated_category;
    }
    function xt(e) {
      return e.live_video_advertiser_details;
    }
    function $t(e) {
      return e.is_eligible_for_ads_budgets_l2_flex_upsell;
    }
    function Pt(e) {
      return e.is_du_flex_defaulting_opt_out_enabled;
    }
    function Nt(e) {
      return e.is_using_higher_daily_flex_rate;
    }
    function Mt(e) {
      return e.if_viewer_has_permission_to_advertise;
    }
    function wt(e) {
      return e.ctx_dfo_objective_defaults;
    }
    function At(e) {
      return e.marketing_messages_account_settings;
    }
    function Ft(e) {
      return e.is_pending_numbers_exposure_flag_enabled;
    }
    function Ot(e) {
      return e.is_placement_soft_opt_out_enabled;
    }
    function Bt(e, t) {
      return t.id == null
        ? null
        : { id: o("AdsAdObjectRelayIDUtils").adObjectRelayIDToString(t.id) };
    }
    ((l.ClientAdAccount = s),
      (l.self = u),
      (l.ad_account = c),
      (l.combined_adgroups = d),
      (l.combined_campaign_groups = m),
      (l.combined_campaign_group = p),
      (l.combined_campaign = _),
      (l.combined_campaign_groups_typed = f),
      (l.combined_campaigns = g),
      (l.account_id = h),
      (l.override_account_currency_ratio_to_usd = y),
      (l.override_account_status = C),
      (l.override_adtrust_dsl = b),
      (l.override_archived_adgroup_count = v),
      (l.override_archived_campaign_count = S),
      (l.override_archived_campaign_group_count = R),
      (l.override_attr_window_deprecation_group = L),
      (l.override_attribution_spec = E),
      (l.override_passback_attribution_spec = k),
      (l.agency_fee_config = I),
      (l.override_average_daily_campaign_budget = T),
      (l.override_average_lifetime_campaign_budget = D),
      (l.override_average_daily_campaign_group_budget = x),
      (l.override_average_lifetime_campaign_group_budget = $),
      (l.override_brand_safety_content_filter_levels = P),
      (l.override_brand_safety_inherited_content_filter_levels = N),
      (l.override_brand_safety_excluded_topics = M),
      (l.business = w),
      (l.override_ads_business = A),
      (l.ads_business = F),
      (l.override_business_country_code = O),
      (l.override_business_restriction_reason = B),
      (l.override_business_verification_status = W),
      (l.override_businessprojects = q),
      (l.override_can_bypass_fs_check = U),
      (l.override_capabilities = V),
      (l.override_created_time = H),
      (l.currency = G),
      (l.override_currency = z),
      (l.override_disable_reason = j),
      (l.override_default_dsa_beneficiary = K),
      (l.override_default_dsa_payor = Q),
      (l.override_default_unified_attribution_spec = X),
      (l.override_dynamic_probation_dsl = Y),
      (l.override_end_advertiser_name = J),
      (l.override_funding_source = Z),
      (l.override_flex_single_objective = ee),
      (l.override_gk_do_not_use = te),
      (l.override_self_resolve_uri = ne),
      (l.override_has_combo_cards_on_file = re),
      (l.override_has_migrated_permissions = oe),
      (l.override_preferred_value_rule_collection = ae),
      (l.override_value_rules_placement_suggested_spec = ie),
      (l.engagement_hub_primary_participant_status = le),
      (l.engagement_hub_primary_participant_business_id = se),
      (l.engagement_hub_primary_participant_id = ue),
      (l.ads_manager_beta_enrollment_status = ce),
      (l.ads_manager_beta_has_opted_out = de),
      (l.ads_manager_beta_ai_recap_visible = me),
      (l.ads_manager_beta_monitor_agent_visible = pe),
      (l.ads_manager_beta_universal_composer_visible = _e),
      (l.override_io_number = fe),
      (l.ads_io_number = ge),
      (l.override_is_biz_migration_eligible = he),
      (l.override_is_business_allowed_to_advertise = ye),
      (l.override_is_business_verification_eligible = Ce),
      (l.override_is_ctx_advertiser = be),
      (l.override_is_mi_billing_info_updated = ve),
      (l.override_is_new_advertiser = Se),
      (l.override_is_pinless_debit_eligible = Re),
      (l.override_is_tax_id_required = Le),
      (l.override_is_tier_0 = Ee),
      (l.override_is_tier_0_full = ke),
      (l.override_is_tier_1 = Ie),
      (l.override_is_shopless_awpt_eligible = Te),
      (l.override_is_non_commerce_vertical = De),
      (l.override_is_tier_restricted = xe),
      (l.override_is_user_allowed_to_advertise = $e),
      (l.override_line_numbers = Pe),
      (l.override_min_campaign_group_spend_cap = Ne),
      (l.override_max_daily_budget = Me),
      (l.override_min_daily_budget = we),
      (l.override_modeled_reporting_type = Ae),
      (l.override_moo_default_conversion_bid = Fe),
      (l.override_name = Oe),
      (l.override_offsite_pixels_tos_accepted = Be),
      (l.override_onbehalf_requests = We),
      (l.purchase_optimization_eligible_page_id = qe),
      (l.override_rf_spec = Ue),
      (l.override_ctwa_smb_enforcing_days_left = Ve),
      (l.tax_country = He),
      (l.sales_segment_v2 = Ge),
      (l.override_segment = ze),
      (l.timezone_id = je),
      (l.override_timezone_name = Ke),
      (l.override_timezone_offset_hours_utc = Qe),
      (l.override_tos_accepted = Xe),
      (l.override_user_settings = Ye),
      (l.override_userpermissions = Je),
      (l.override_users = Ze),
      (l.override_viewable_business = et),
      (l.override_ad_account_promotable_objects = tt),
      (l.override_advertiser_verification_status = nt),
      (l.override_funding_source_details = rt),
      (l.override_is_attribution_spec_system_default = ot),
      (l.override_is_prepay_account = at),
      (l.override_pages_in_authorizations = it),
      (l.override_spend_cap = lt),
      (l.override_direct_deals_tos_accepted = st),
      (l.is_account_spending_on_addressable_eligible_shop_opportunities = ut),
      (l.saip_ad_account_experience_info = ct),
      (l.override_required_tax_id_type = dt),
      (l.override_archived_campaign_acount = mt),
      (l.override_archived_campaign_group_acount = pt),
      (l.override_suggested_campaign_budget = _t),
      (l.override_page_authorized_country_for_political_ads = ft),
      (l.override_hasSuperRead = gt),
      (l.editing_combined_adgroups = ht),
      (l.editing_combined_campaigns = yt),
      (l.editing_combined_campaign_groups = Ct),
      (l.override_is_ba_skip_delayed_eligible = bt),
      (l.show_sac_campaign_group_input = vt),
      (l.is_closed_by_advertiser_compromise_bot = St),
      (l.is_omnichannel_campaign_eligible = Rt),
      (l.is_mm_lite_api_enabled = Lt),
      (l.is_wa_lightweight_business = Et),
      (l.is_pageless_ctwa_eligible = kt),
      (l.is_youth_ads_pao_basic_advertiser = It),
      (l.is_youth_ads_pao_basic_advertiser_announcement_eligible = Tt),
      (l.is_eligible_for_advantage_plus_creative_regulated_category = Dt),
      (l.live_video_advertiser_details = xt),
      (l.is_eligible_for_ads_budgets_l2_flex_upsell = $t),
      (l.is_du_flex_defaulting_opt_out_enabled = Pt),
      (l.is_using_higher_daily_flex_rate = Nt),
      (l.if_viewer_has_permission_to_advertise = Mt),
      (l.ctx_dfo_objective_defaults = wt),
      (l.marketing_messages_account_settings = At),
      (l.is_pending_numbers_exposure_flag_enabled = Ft),
      (l.is_placement_soft_opt_out_enabled = Ot),
      (l.combined_adgroup = Bt));
  },
  98,
);
