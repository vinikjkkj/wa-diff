__d(
  "CombinedCampaign-resolvers",
  [
    "AdAccountIDConverter",
    "AdsAPIOptimizationGoals",
    "AdsAdObjectRelayIDUtils",
    "AdsDML",
    "AdsDMLUtils",
    "AdsManagerAccountIDToNodeIDUtils",
    "AdsRelayReadInteropHostIDUtils",
    "AdsRelayReadInteropLogHostID",
    "AdsUEditorHostIDs",
    "err",
    "gkx",
    "ifRequired",
    "nullthrows",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsDML")
        .Query({ name: i.id, liveResolverDMLQuery: !0 })
        .Derived(function (e) {
          return e.data.L2Campaign(e.vars.id, function (t) {
            return t != null
              ? {
                  adObjectLevel: e.vars.adObjectLevel,
                  campaign: t,
                  hostID: e.vars.hostID,
                  id: o(
                    "AdsRelayReadInteropHostIDUtils",
                  ).encodeRelayIDWithHostID(
                    e.vars.id,
                    e.vars.hostID,
                    e.vars.adObjectLevel,
                  ),
                }
              : null;
          });
        }),
      s = function () {
        var e = r("ifRequired")(
          "AdsCampaignBulkEditStore",
          function (e) {
            return e;
          },
          function () {},
        );
        return r("nullthrows")(
          e,
          "The AdsCampaignBulkEditStore store is not available. This likely means this data is being accessed outside of the L2 bulk edit flow.",
        );
      },
      u = function () {
        var e = s();
        return o("AdsDMLUtils").storeToQuery({
          dataGetter: function (t, n) {
            var e,
              r =
                (e = n.getState().rows.get(t.id)) == null ||
                e.current.toJS == null
                  ? void 0
                  : e.current.toJS();
            return r != null
              ? {
                  adObjectLevel: t.adObjectLevel,
                  campaign: r,
                  hostID: t.hostID,
                  id: o(
                    "AdsRelayReadInteropHostIDUtils",
                  ).encodeRelayIDWithHostID(t.id, t.hostID, t.adObjectLevel),
                }
              : null;
          },
          store: e,
        });
      };
    function c(t) {
      return o("AdsDML").subscribeQueryLive(e, t);
    }
    function d(e) {
      var t = o("AdsRelayReadInteropHostIDUtils").decodeRelayIDWithHostID(e),
        n = t.adObjectLevel,
        a = t.hostID,
        l = t.id;
      if (
        (o("AdsRelayReadInteropLogHostID").maybeLogHostID(a, i.id),
        n != null &&
          n !== o("AdsAdObjectRelayIDUtils").AdsUEditorAdObjectLevels.CAMPAIGN)
      )
        return c({ adObjectLevel: n, hostID: a, id: l });
      switch (a) {
        case r("AdsUEditorHostIDs").EDITING:
        case r("AdsUEditorHostIDs").TEST_AND_LEARN:
        case r("AdsUEditorHostIDs").EDITING_CREATIVE_CONTAINER:
          return c({ adObjectLevel: n, hostID: a, id: l });
        case r("AdsUEditorHostIDs").BULK_EDIT_DIALOG:
          return o("AdsDML").subscribeQueryLive(u(), {
            adObjectLevel: n,
            hostID: a,
            id: l,
          });
        case r("AdsUEditorHostIDs").CREATION:
        default:
          throw r("err")("Unhandled hostID " + a);
      }
    }
    function m(e) {
      return e.campaign;
    }
    function p(e) {
      return { id: e.campaign.account_id };
    }
    function _(e) {
      var t = e.campaign.account_id,
        n = o("AdsManagerAccountIDToNodeIDUtils").getAccountNodeID(t);
      return n == null ? null : { id: n };
    }
    function f(e) {
      return { id: o("AdAccountIDConverter").toActID(e.campaign.account_id) };
    }
    function g(e) {
      return { id: e.campaign.id };
    }
    function h(e) {
      return e.campaign.account_id;
    }
    function y(e) {
      return e.campaign.id;
    }
    function C(e) {
      return e.campaign.attribution_count_type;
    }
    function b(e) {
      return e.campaign.attribution_spec;
    }
    function v(e) {
      return e.campaign.bid_amount;
    }
    function S(e) {
      return e.campaign.bid_strategy;
    }
    function R(e) {
      return e.campaign.cost_bidding_mode;
    }
    function L(e) {
      return e.campaign.brand_safety_config;
    }
    function E(e) {
      return e.campaign.retail_audience_config;
    }
    function k(e) {
      return e.campaign.calling_settings;
    }
    function I(e) {
      return e.campaign.messaging_structured_lead_spec;
    }
    function T(e) {
      return e.campaign.messaging_structured_lead_template_id;
    }
    function D(e) {
      return e.campaign.campaign_id;
    }
    function x(e) {
      var t = e.hostID;
      return {
        id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
          e.campaign.campaign_id,
          t,
          e.adObjectLevel,
        ),
      };
    }
    function $(e) {
      return e.campaign.budget_scaling_cost_target;
    }
    function P(e) {
      return e.campaign.budget_scaling_extra_budget;
    }
    function N(e) {
      return e.campaign.budget_scaling_cost_target;
    }
    function M(e) {
      return e.campaign.budget_scaling_extra_budget;
    }
    function w(e) {
      return e.campaign.budget_scaling_cost_target_default;
    }
    function A(e) {
      return e.campaign.budget_scaling_budget_multiplier_default;
    }
    function F(e) {
      return e.campaign.budget_scaling_is_active;
    }
    function O(e) {
      return e.campaign.daily_budget;
    }
    function B(e) {
      return e.campaign.min_budget_spend_percentage;
    }
    function W(e) {
      return e.campaign.max_budget_spend_percentage;
    }
    function q(e) {
      return e.campaign.destination_type;
    }
    function U(e) {
      return e.campaign.automatic_manual_state;
    }
    function V(e) {
      return e.campaign.end_time;
    }
    function H(e) {
      return e.campaign.has_active_da_aco_ad;
    }
    function G(e) {
      return e.campaign.is_ba_skip_delayed_eligible;
    }
    function z(e) {
      return e.campaign.biz_ai_enabled_state;
    }
    function j(e) {
      return e.campaign.catalog_vertical;
    }
    function K(e) {
      return e.campaign.is_dynamic_creative_asset_customization;
    }
    function Q(e) {
      return e.campaign.is_incremental_attribution_enabled;
    }
    function X(e) {
      return e.campaign.is_sequenced_conversion_creation;
    }
    function Y(e) {
      return e.campaign.is_dynamic_creative_optimization;
    }
    function J(e) {
      return e.campaign.is_dynamic_creative;
    }
    function Z(e) {
      return e.campaign.is_eligible_for_advantage_plus_audience;
    }
    function ee(e) {
      return e.campaign.adaptive_geo_exclusion_eligible;
    }
    function te(e) {
      return e.campaign.is_average_price_pacing;
    }
    function ne(e) {
      return e.campaign.is_pca_unifiable_with_catalog;
    }
    function re(e) {
      return e.campaign.lifetime_budget;
    }
    function oe(e) {
      return e.campaign.name;
    }
    function ae() {
      return r("qex")._("2057") === !0;
    }
    function ie(e) {
      var t = e.campaign.optimization_goal;
      return t == null && ae() ? r("AdsAPIOptimizationGoals").NONE : t;
    }
    function le(e) {
      return e.campaign.pacing_type;
    }
    function se(e) {
      return e.campaign.promoted_object;
    }
    function ue(e) {
      return { id: e.campaign.id };
    }
    function ce(e) {
      return e.campaign.saved_audience_id;
    }
    function de(e) {
      return e.campaign.source_adset_id;
    }
    function me(e) {
      return e.campaign.source_adset_id == null
        ? null
        : {
            id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
              e.campaign.source_adset_id,
              e.hostID,
              e.adObjectLevel,
            ),
          };
    }
    function pe(e) {
      return e.campaign.start_time;
    }
    function _e(e) {
      return e.campaign.targeting_as_signal;
    }
    function fe(e) {
      return e.campaign.targeting;
    }
    function ge(e) {
      return e.campaign.campaign_targeting_consolidation;
    }
    function he(e) {
      return e.campaign.updated_time;
    }
    function ye(e) {
      return e.campaign.topline_id;
    }
    function Ce(e) {
      return e.campaign.ad_count;
    }
    function be(e) {
      return e.campaign.ad_keywords;
    }
    function ve(e) {
      return e.campaign.adset_schedule;
    }
    function Se(e) {
      return e.campaign.asset_feed_id;
    }
    function Re(e) {
      return e.campaign.asset_feed_optimization_type;
    }
    function Le(e) {
      return e.campaign.bid_adjustments;
    }
    function Ee(e) {
      return e.campaign.bid_constraints;
    }
    function ke(e) {
      return e.campaign.bid_constraints_spec;
    }
    function Ie(e) {
      return e.campaign.bid_info;
    }
    function Te(e) {
      return e.campaign.bid_type;
    }
    function De(e) {
      return e.campaign.billing_event;
    }
    function xe(e) {
      return e.campaign.budget_remaining;
    }
    function $e(e) {
      return e.campaign.budget_split_metadata_id;
    }
    function Pe(e) {
      return e.campaign.campaign_active_time;
    }
    function Ne(e) {
      return e.campaign.campaign_attribution;
    }
    function Me(e) {
      return e.campaign.campaign_creation_source;
    }
    function we(e) {
      return e.campaign.conversion_goal_id;
    }
    function Ae(e) {
      return e.campaign.conversion_location;
    }
    function Fe(e) {
      return e.campaign.conversion_locations;
    }
    function Oe(e) {
      return e.campaign.created_time;
    }
    function Be(e) {
      return e.campaign.cpr_benchmark;
    }
    function We(e) {
      return e.campaign.audience_reach_insights;
    }
    function qe(e) {
      return e.campaign.creative_diversity_label;
    }
    function Ue(e) {
      return e.campaign.creative_diversity_score;
    }
    function Ve(e) {
      return e.campaign.creative_fatigue_prediction_ple;
    }
    function He(e) {
      return e.campaign.repeat_reach_state;
    }
    function Ge(e) {
      return e.campaign.creative_sequence;
    }
    function ze(e) {
      return e.campaign.creative_sequence_repetition_pattern;
    }
    function je(e) {
      return e.campaign.daily_imps;
    }
    function Ke(e) {
      return e.campaign.daily_min_spend_target;
    }
    function Qe(e) {
      return e.campaign.daily_spend_cap;
    }
    function Xe(e) {
      return e.campaign.delivery_info;
    }
    function Ye(e) {
      return e.campaign.delivery_status;
    }
    function Je(e) {
      return e.campaign.delivery_sub_status;
    }
    function Ze(e) {
      return e.campaign.dsa_beneficiary;
    }
    function et(e) {
      return e.campaign.dsa_payor;
    }
    function tt(e) {
      return e.campaign.effective_status;
    }
    function nt(e) {
      return e.campaign.existing_customer_budget_percentage;
    }
    function rt(e) {
      return e.campaign.external_bid;
    }
    function ot(e) {
      return e.campaign.frequency_control_specs;
    }
    function at(e) {
      return e.campaign.full_funnel_exploration_mode;
    }
    function it(e) {
      return e.campaign.has_active_aco_autoflow_ad;
    }
    function lt(e) {
      return e.campaign.has_inspiration_gallery_consent;
    }
    function st(e) {
      return e.campaign.has_legacy_omni_value_rule;
    }
    function ut(e) {
      return e.campaign.include_in_ad_study_cell_id;
    }
    function ct(e) {
      return e.campaign.include_in_ad_study_id;
    }
    function dt(e) {
      return e.campaign.io_number;
    }
    function mt(e) {
      return e.campaign.is_autobid;
    }
    function pt(e) {
      return e.campaign.is_dynamic_creative_format_automation;
    }
    function _t(e) {
      return e.campaign.is_message_marketing;
    }
    function ft(e) {
      return e.campaign.is_dc_follow_optimized;
    }
    function gt(e) {
      return e.campaign.is_organic_ad_joint_optimized;
    }
    function ht(e) {
      return e.campaign.is_pv_follow_optimized;
    }
    function yt(e) {
      return e.campaign.is_unified_attribution_window;
    }
    function Ct(e) {
      return e.campaign.is_using_target_cpa;
    }
    function bt(e) {
      return e.campaign.lifetime_imps;
    }
    function vt(e) {
      return e.campaign.lifetime_min_spend_target;
    }
    function St(e) {
      return e.campaign.lifetime_reach;
    }
    function Rt(e) {
      return e.campaign.lifetime_spend_cap;
    }
    function Lt(e) {
      return e.campaign.lifetime_spent;
    }
    function Et(e) {
      return e.campaign.lightweight_split_test;
    }
    function kt(e) {
      return e.campaign.lightweight_split_test_options;
    }
    function It(e) {
      return e.campaign.line_number;
    }
    function Tt(e) {
      return e.campaign.marketing_goal;
    }
    function Dt(e) {
      return e.campaign.metrics_metadata;
    }
    function xt(e) {
      return e.campaign.multi_ads;
    }
    function $t(e) {
      return e.campaign.multi_event_conversion_attribution_window_seconds;
    }
    function Pt(e) {
      return e.campaign.multi_optimization_goal_weight;
    }
    function Nt(e) {
      return e.campaign.naming_template_custom_fields;
    }
    function Mt(e) {
      return e.campaign.optimization_sub_event;
    }
    function wt(e) {
      return e.campaign.placement;
    }
    function At(e) {
      return e.campaign.prorated_daily_budget;
    }
    function Ft(e) {
      return e.campaign.recurring_budget_semantics;
    }
    function Ot(e) {
      var t;
      return (t = e.campaign) == null
        ? void 0
        : t.regional_regulated_categories;
    }
    function Bt(e) {
      var t;
      return (t = e.campaign) == null
        ? void 0
        : t.regional_regulation_identities;
    }
    function Wt(e) {
      return e.campaign.rf_prediction_id;
    }
    function qt(e) {
      var t = e.campaign.rf_prediction_id;
      return t != null ? { id: String(t) } : null;
    }
    function Ut(e) {
      return e.campaign.search_themes;
    }
    function Vt(e) {
      return e.campaign.shops_ads_metadata_tags;
    }
    function Ht(e) {
      return e.campaign.source_adset_id;
    }
    function Gt(e) {
      return e.campaign.status;
    }
    function zt(e) {
      return e.campaign.study_ids;
    }
    function jt(e) {
      return e.campaign.time_based_ad_rotation_id_blocks;
    }
    function Kt(e) {
      return e.campaign.time_based_ad_rotation_intervals;
    }
    function Qt(e) {
      return e.campaign.time_suggestion;
    }
    function Xt(e) {
      return e.campaign.conversion_value_expression_spec;
    }
    function Yt(e) {
      return { id: e.campaign.campaign_id };
    }
    function Jt(e) {
      return e.campaign.live_video_ad_campaign_config;
    }
    function Zt(e) {
      return e.campaign.value_adjustment_rule_collection_id;
    }
    function en(e) {
      return e.campaign.value_rule_set_id;
    }
    function tn(e) {
      return e.campaign.value_rules_entry_point;
    }
    function nn(e) {
      return e.campaign.value_rules_spec;
    }
    function rn(e) {
      return e.campaign.placement_soft_opt_out;
    }
    function on(e) {
      return {
        adObjectLevel: e.adObjectLevel,
        hostID: e.hostID,
        id: e.campaign.id,
      };
    }
    function an(e) {
      return e.campaign.sourced_content_brief_id;
    }
    function ln(e) {
      return e.campaign.campaign_goal;
    }
    function sn(e) {
      var t,
        n,
        o,
        a,
        i,
        l,
        s = e.campaign.promoted_object,
        u =
          (t =
            (n =
              (o = s == null ? void 0 : s.custom_event_type) != null
                ? o
                : s == null ||
                    (a = s.omnichannel_object) == null ||
                    (a = a.pixel) == null ||
                    (a = a.at(0)) == null
                  ? void 0
                  : a.custom_event_type) != null
              ? n
              : s == null ||
                  (i = s.omnichannel_object) == null ||
                  (i = i.app) == null ||
                  (i = i.at(0)) == null
                ? void 0
                : i.custom_event_type) != null
            ? t
            : s == null ||
                (l = s.omnichannel_object) == null ||
                (l = l.offline) == null ||
                (l = l.at(0)) == null
              ? void 0
              : l.custom_event_type;
      return u === "PURCHASE"
        ? !0
        : u === "ADD_TO_CART"
          ? r("gkx")("12394")
          : u === "ADD_TO_WISHLIST"
            ? r("gkx")("25477")
            : !1;
    }
    function un(e) {
      var t = e.campaign.optimization_goal;
      return (
        t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS ||
        t === r("AdsAPIOptimizationGoals").VALUE
      );
    }
    ((l.CombinedCampaign = d),
      (l.self = m),
      (l.ad_account = p),
      (l.server_ad_account = _),
      (l.server_ad_account_ref = f),
      (l.server_ad_campaign = g),
      (l.ad_account_id = h),
      (l.ad_object_id = y),
      (l.attribution_count_type = C),
      (l.attribution_spec = b),
      (l.bid_amount = v),
      (l.bid_strategy = S),
      (l.cost_bidding_mode = R),
      (l.brand_safety_config = L),
      (l.retail_audience_config = E),
      (l.calling_settings = k),
      (l.messaging_structured_lead_spec = I),
      (l.messaging_structured_lead_template_id = T),
      (l.campaign_id = D),
      (l.combined_campaign_group = x),
      (l.budget_scaling_cost_target = $),
      (l.budget_scaling_extra_budget = P),
      (l.budget_scaling_cost_target_safe_value_str = N),
      (l.budget_scaling_extra_budget_safe_value_str = M),
      (l.budget_scaling_cost_target_default = w),
      (l.budget_scaling_budget_multiplier_default = A),
      (l.budget_scaling_is_active = F),
      (l.daily_budget = O),
      (l.min_budget_spend_percentage = B),
      (l.max_budget_spend_percentage = W),
      (l.destination_type = q),
      (l.automatic_manual_state = U),
      (l.end_time = V),
      (l.has_active_da_aco_ad = H),
      (l.is_ba_skip_delayed_eligible = G),
      (l.biz_ai_enabled_state = z),
      (l.catalog_vertical = j),
      (l.is_dynamic_creative_asset_customization = K),
      (l.is_incremental_attribution_enabled = Q),
      (l.is_sequenced_conversion_creation = X),
      (l.is_dynamic_creative_optimization = Y),
      (l.is_dynamic_creative = J),
      (l.is_eligible_for_advantage_plus_audience = Z),
      (l.adaptive_geo_exclusion_eligible = ee),
      (l.is_average_price_pacing = te),
      (l.is_pca_unifiable_with_catalog = ne),
      (l.lifetime_budget = re),
      (l.name = oe),
      (l.optimization_goal = ie),
      (l.pacing_type = le),
      (l.promoted_object = se),
      (l.saved_audience = ue),
      (l.saved_audience_id = ce),
      (l.source_ad_id = de),
      (l.source_object = me),
      (l.start_time = pe),
      (l.targeting_as_signal = _e),
      (l.targeting = fe),
      (l.campaign_targeting_consolidation = ge),
      (l.updated_time = he),
      (l.topline_id = ye),
      (l.ad_count = Ce),
      (l.ad_keywords = be),
      (l.adset_schedule = ve),
      (l.asset_feed_id = Se),
      (l.asset_feed_optimization_type = Re),
      (l.bid_adjustments = Le),
      (l.bid_constraints = Ee),
      (l.bid_constraints_spec = ke),
      (l.bid_info = Ie),
      (l.bid_type = Te),
      (l.billing_event = De),
      (l.budget_remaining = xe),
      (l.budget_split_metadata_id = $e),
      (l.campaign_active_time = Pe),
      (l.campaign_attribution = Ne),
      (l.campaign_creation_source = Me),
      (l.conversion_goal_id = we),
      (l.conversion_location = Ae),
      (l.conversion_locations = Fe),
      (l.created_time = Oe),
      (l.cpr_benchmark = Be),
      (l.audience_reach_insights = We),
      (l.creative_diversity_label = qe),
      (l.creative_diversity_score = Ue),
      (l.creative_fatigue_prediction_ple = Ve),
      (l.repeat_reach_state = He),
      (l.creative_sequence = Ge),
      (l.creative_sequence_repetition_pattern = ze),
      (l.daily_imps = je),
      (l.daily_min_spend_target = Ke),
      (l.daily_spend_cap = Qe),
      (l.delivery_info = Xe),
      (l.delivery_status = Ye),
      (l.delivery_sub_status = Je),
      (l.dsa_beneficiary = Ze),
      (l.dsa_payor = et),
      (l.effective_status = tt),
      (l.existing_customer_budget_percentage = nt),
      (l.external_bid = rt),
      (l.frequency_control_specs = ot),
      (l.full_funnel_exploration_mode = at),
      (l.has_active_aco_autoflow_ad = it),
      (l.has_inspiration_gallery_consent = lt),
      (l.has_legacy_omni_value_rule = st),
      (l.include_in_ad_study_cell_id = ut),
      (l.include_in_ad_study_id = ct),
      (l.io_number = dt),
      (l.is_autobid = mt),
      (l.is_dynamic_creative_format_automation = pt),
      (l.is_message_marketing = _t),
      (l.is_dc_follow_optimized = ft),
      (l.is_organic_ad_joint_optimized = gt),
      (l.is_pv_follow_optimized = ht),
      (l.is_unified_attribution_window = yt),
      (l.is_using_target_cpa = Ct),
      (l.lifetime_imps = bt),
      (l.lifetime_min_spend_target = vt),
      (l.lifetime_reach = St),
      (l.lifetime_spend_cap = Rt),
      (l.lifetime_spent = Lt),
      (l.lightweight_split_test = Et),
      (l.lightweight_split_test_options = kt),
      (l.line_number = It),
      (l.marketing_goal = Tt),
      (l.metrics_metadata = Dt),
      (l.multi_ads = xt),
      (l.multi_event_conversion_attribution_window_seconds = $t),
      (l.multi_optimization_goal_weight = Pt),
      (l.naming_template_custom_fields = Nt),
      (l.optimization_sub_event = Mt),
      (l.placement = wt),
      (l.prorated_daily_budget = At),
      (l.recurring_budget_semantics = Ft),
      (l.regional_regulated_categories = Ot),
      (l.regional_regulation_identities = Bt),
      (l.rf_prediction_id = Wt),
      (l.rf_prediction = qt),
      (l.search_themes = Ut),
      (l.shops_ads_metadata_tags = Vt),
      (l.source_adset_id = Ht),
      (l.status = Gt),
      (l.study_ids = zt),
      (l.time_based_ad_rotation_id_blocks = jt),
      (l.time_based_ad_rotation_intervals = Kt),
      (l.time_suggestion = Qt),
      (l.conversion_value_expression_spec = Xt),
      (l.dynamic_targeting_category = Yt),
      (l.live_video_ad_campaign_config = Jt),
      (l.value_adjustment_rule_collection_id = Zt),
      (l.value_rule_set_id = en),
      (l.value_rules_entry_point = tn),
      (l.value_rules_spec = nn),
      (l.placement_soft_opt_out = rn),
      (l.utils = on),
      (l.sourced_content_brief_id = an),
      (l.campaign_goal = ln),
      (l.is_conversion_event_supported_for_pso = sn),
      (l.is_optimization_goal_supported_for_pso = un));
  },
  98,
);
