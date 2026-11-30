__d(
  "CombinedCampaignGroup-resolvers",
  [
    "AdAccountIDConverter",
    "AdsAPIBidStrategies",
    "AdsAPIPacingType",
    "AdsAdObjectRelayIDUtils",
    "AdsDML",
    "AdsDMLUtils",
    "AdsManagerAccountIDToNodeIDUtils",
    "AdsRelayReadInteropHostIDUtils",
    "AdsRelayReadInteropLogHostID",
    "AdsUEditorHostIDs",
    "ISOCountryCode",
    "err",
    "getGraphQLEnumSafe",
    "ifRequired",
    "nullthrows",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("AdsDML")
        .Query({ name: i.id, liveResolverDMLQuery: !0 })
        .Derived(function (e) {
          var t = e.data.L3CampaignGroup(e.vars.id, function (e) {
            return e;
          });
          return t != null
            ? {
                adObjectLevel: e.vars.adObjectLevel,
                campaignGroup: t,
                hostID: e.vars.hostID,
                id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
                  e.vars.id,
                  e.vars.hostID,
                  e.vars.adObjectLevel,
                ),
              }
            : null;
        }),
      s = function () {
        var e = r("ifRequired")("AdsCampaignGroupBulkEditStore", function (e) {
          return e;
        });
        return r("nullthrows")(
          e,
          "The AdsCampaignGroupBulkEditStore is not available. This likely means this data is being accessed outside of the L3 bulk edit flow.",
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
                  campaignGroup: r,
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
          n !==
            o("AdsAdObjectRelayIDUtils").AdsUEditorAdObjectLevels
              .CAMPAIGN_GROUP)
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
      return e.campaignGroup;
    }
    function p(e) {
      return e.campaignGroup.ab_test_config;
    }
    function _(e) {
      return e.campaignGroup.auto_scale_config;
    }
    function f(e) {
      return { id: e.campaignGroup.account_id };
    }
    function g(e) {
      var t = e.campaignGroup.account_id,
        n = o("AdsManagerAccountIDToNodeIDUtils").getAccountNodeID(t);
      return n == null ? null : { id: n };
    }
    function h(e) {
      return {
        id: o("AdAccountIDConverter").toActID(e.campaignGroup.account_id),
      };
    }
    function y(e) {
      var t,
        n =
          (t = e.campaignGroup.promoted_object) == null
            ? void 0
            : t.product_catalog_id;
      return n == null ? null : { id: n };
    }
    function C(e) {
      return e.campaignGroup.adlabels;
    }
    function b(e) {
      return e.campaignGroup.adset_bid_amounts;
    }
    function v(e) {
      return e.campaignGroup.ad_creation_package_config;
    }
    function S(e) {
      return e.campaignGroup.id;
    }
    function R(e) {
      var t, n;
      return (t =
        (n = e.campaignGroup.bid_constraints) == null
          ? void 0
          : n.cpa_average_target) != null
        ? t
        : null;
    }
    function L(e) {
      var t, n;
      return (t =
        (n = e.campaignGroup.bid_constraints) == null
          ? void 0
          : n.roas_average_floor) != null
        ? t
        : null;
    }
    function E(e) {
      return e.campaignGroup.bid_strategy;
    }
    function k(e) {
      return e.campaignGroup.bid_strategy == null
        ? null
        : r("getGraphQLEnumSafe")(
            r("AdsAPIBidStrategies"),
            e.campaignGroup.bid_strategy,
          );
    }
    function I(e) {
      return e.campaignGroup.boosted_component_client_app_id;
    }
    function T(e) {
      return e.campaignGroup.boosted_component_product;
    }
    function D(e) {
      return e.campaignGroup.boosted_page_id;
    }
    function x(e) {
      return e.campaignGroup.brand_lift_studies;
    }
    function $(e) {
      return e.campaignGroup.budget_remaining == null
        ? "0"
        : e.campaignGroup.budget_remaining;
    }
    function P(e) {
      return e.campaignGroup.buy_with_integration_partner;
    }
    function N(e) {
      return e.campaignGroup.buy_with_prime_type;
    }
    function M(e) {
      return e.campaignGroup.buying_type;
    }
    function w(e) {
      return e.campaignGroup.buying_type;
    }
    function A(e) {
      return e.campaignGroup.campaign_group_active_time;
    }
    function F(e) {
      return e.campaignGroup.campaign_group_creation_source;
    }
    function O(e) {
      return e.campaignGroup.can_use_spend_cap;
    }
    function B(e) {
      return e.campaignGroup.collaborative_ads_partner_info;
    }
    function W(e) {
      return e.campaignGroup.created_time;
    }
    function q(e) {
      return e.campaignGroup.budget_scaling_cost_target;
    }
    function U(e) {
      return e.campaignGroup.budget_scaling_extra_budget;
    }
    function V(e) {
      return e.campaignGroup.budget_scaling_cost_target;
    }
    function H(e) {
      return e.campaignGroup.budget_scaling_extra_budget;
    }
    function G(e) {
      return e.campaignGroup.budget_scaling_cost_target_default;
    }
    function z(e) {
      return e.campaignGroup.budget_scaling_budget_multiplier_default;
    }
    function j(e) {
      return e.campaignGroup.budget_scaling_is_active;
    }
    function K(e) {
      return e.campaignGroup.daily_budget;
    }
    function Q(e) {
      return e.campaignGroup.daily_budget;
    }
    function X(e) {
      return e.campaignGroup.daily_budget;
    }
    function Y(e) {
      return e.campaignGroup.daily_budget == null
        ? 0
        : parseInt(e.campaignGroup.daily_budget, 10);
    }
    function J(e) {
      return e.campaignGroup.effective_status;
    }
    function Z(e) {
      return e.campaignGroup.incremental_conversion_optimization_config;
    }
    function ee(e) {
      return e.campaignGroup.is_autobid;
    }
    function te(e) {
      return e.campaignGroup.is_average_price_pacing;
    }
    function ne(e) {
      var t;
      return (t = e.campaignGroup.is_message_campaign) != null ? t : !1;
    }
    function re(e) {
      return e.campaignGroup.is_meta_moment_maker_enabled;
    }
    function oe(e) {
      return e.campaignGroup.is_odax_campaign_group;
    }
    function ae(e) {
      return e.campaignGroup.is_reels_trending_ads_enabled;
    }
    function ie(e) {
      var t;
      return (t = e.campaignGroup.frequency_control_specs) != null ? t : [];
    }
    function le(e) {
      return e.campaignGroup.is_opted_into_experiments;
    }
    function se(e) {
      return e.campaignGroup.is_skadnetwork_attribution;
    }
    function ue(e) {
      return e.campaignGroup.agency_fee_config;
    }
    function ce(e) {
      return e.campaignGroup.is_using_l3_schedule;
    }
    function de(e) {
      return e.campaignGroup.last_budget_toggling_time;
    }
    function me(e) {
      return e.campaignGroup.lifetime_budget;
    }
    function pe(e) {
      return e.campaignGroup.lifetime_budget == null
        ? null
        : parseInt(e.campaignGroup.lifetime_budget, 10);
    }
    function _e(e) {
      return e.campaignGroup.lifetime_spent;
    }
    function fe(e) {
      return e.campaignGroup.lightweight_split_test;
    }
    function ge(e) {
      return e.campaignGroup.lightweight_split_test_options;
    }
    function he(e) {
      return e.campaignGroup.mc_experience_config;
    }
    function ye(e) {
      return e.campaignGroup.name;
    }
    function Ce(e) {
      return e.campaignGroup.naming_template_custom_fields;
    }
    function be(e) {
      return e.campaignGroup.objective;
    }
    function ve(e) {
      return e.campaignGroup.objective;
    }
    function Se(e) {
      var t;
      return (t = e.campaignGroup.pacing_type) == null
        ? void 0
        : t
            .map(function (e) {
              return r("getGraphQLEnumSafe")(r("AdsAPIPacingType"), e);
            })
            .filter(Boolean);
    }
    function Re(e) {
      return e.campaignGroup.primary_attribution;
    }
    function Le(e) {
      return e.campaignGroup.is_pca_unified;
    }
    function Ee(e) {
      return e.campaignGroup.is_pca_unifiable;
    }
    function ke(e) {
      return e.campaignGroup.promoted_object;
    }
    function Ie(e) {
      return (
        r("observeRuntimeType")(
          e,
          "CombinedCampaignGroup-resolvers.rf_campaign_type.model",
        ),
        e.campaignGroup.rf_campaign_type
      );
    }
    function Te(e) {
      return e.campaignGroup.is_hp1_enabled;
    }
    function De(e) {
      return e.campaignGroup.smart_promotion_type;
    }
    function xe(e) {
      return e.campaignGroup.source_campaign_id;
    }
    function $e(e) {
      return e.campaignGroup.source_recommendation_type;
    }
    function Pe(e) {
      return e.campaignGroup.source_campaign_id != null
        ? {
            id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
              e.campaignGroup.source_campaign_id,
              e.hostID,
              e.adObjectLevel,
            ),
          }
        : null;
    }
    function Ne(e) {
      return e.campaignGroup.special_ad_categories;
    }
    function Me(e) {
      return e.campaignGroup.special_ad_category;
    }
    function we(e) {
      var t;
      return (t = e.campaignGroup.special_ad_category_country) == null
        ? void 0
        : t
            .map(function (e) {
              return r("getGraphQLEnumSafe")(r("ISOCountryCode"), e);
            })
            .filter(Boolean);
    }
    function Ae(e) {
      return e.campaignGroup.spend_cap;
    }
    function Fe(e) {
      var t = e.campaignGroup.spend_cap;
      return t == null ? null : String(t);
    }
    function Oe(e) {
      return e.campaignGroup.start_time;
    }
    function Be(e) {
      return e.campaignGroup.start_time;
    }
    function We(e) {
      return e.campaignGroup.status;
    }
    function qe(e) {
      return e.campaignGroup.stop_time;
    }
    function Ue(e) {
      return e.campaignGroup.stop_time;
    }
    function Ve(e) {
      return e.campaignGroup.study_ids;
    }
    function He(e) {
      return e.campaignGroup.include_in_ad_study_id;
    }
    function Ge(e) {
      return e.campaignGroup.rf_prediction_id;
    }
    function ze(e) {
      return e.campaignGroup.topline_id;
    }
    function je(e) {
      return e.campaignGroup.updated_time;
    }
    function Ke(e) {
      return e.campaignGroup.yesterday_spent;
    }
    function Qe(e) {
      return { id: e.campaignGroup.id };
    }
    function Xe(e) {
      return e.campaignGroup.budget_strategy;
    }
    function Ye(e) {
      return e.campaignGroup.time_suggestion;
    }
    function Je(e) {
      return {
        adObjectLevel: e.adObjectLevel,
        hostID: e.hostID,
        id: e.campaignGroup.id,
      };
    }
    function Ze(e) {
      return e.campaignGroup.is_full_funnel;
    }
    function et(e) {
      return e.campaignGroup.automation_unified_campaign_type;
    }
    function tt(e) {
      return e.campaignGroup.include_in_ad_study_cell_id;
    }
    ((l.CombinedCampaignGroup = d),
      (l.self = m),
      (l.ab_test_config = p),
      (l.auto_scale_config = _),
      (l.ad_account = f),
      (l.server_ad_account = g),
      (l.server_ad_account_ref = h),
      (l.product_catalog = y),
      (l.adlabels = C),
      (l.adset_bid_amounts = b),
      (l.ad_creation_package_config = v),
      (l.ad_object_id = S),
      (l.bid_constraints_cpa_average_target = R),
      (l.bid_constraints_roas_average_floor = L),
      (l.bid_strategy = E),
      (l.bid_strategy_gql = k),
      (l.boosted_component_client_app_id = I),
      (l.boosted_component_product = T),
      (l.boosted_page_id = D),
      (l.brand_lift_studies = x),
      (l.budget_remaining = $),
      (l.buy_with_integration_partner = P),
      (l.buy_with_prime_type = N),
      (l.buying_type = M),
      (l.buying_type_graph_api = w),
      (l.campaign_group_active_time = A),
      (l.campaign_group_creation_source = F),
      (l.can_use_spend_cap = O),
      (l.collaborative_ads_partner_info = B),
      (l.created_time = W),
      (l.budget_scaling_cost_target = q),
      (l.budget_scaling_extra_budget = U),
      (l.budget_scaling_cost_target_safe_value_str = V),
      (l.budget_scaling_extra_budget_safe_value_str = H),
      (l.budget_scaling_cost_target_default = G),
      (l.budget_scaling_budget_multiplier_default = z),
      (l.budget_scaling_is_active = j),
      (l.daily_budget = K),
      (l.daily_budget_safe_value_str = Q),
      (l.daily_budget_normalized_safe_value_str = X),
      (l.daily_budget_gql = Y),
      (l.effective_status = J),
      (l.incremental_conversion_optimization_config = Z),
      (l.is_autobid = ee),
      (l.is_average_price_pacing = te),
      (l.is_message_campaign = ne),
      (l.is_meta_moment_maker_enabled = re),
      (l.is_odax_campaign_group = oe),
      (l.is_reels_trending_ads_enabled = ae),
      (l.frequency_control_specs = ie),
      (l.is_opted_into_experiments = le),
      (l.is_skadnetwork_attribution = se),
      (l.agency_fee_config = ue),
      (l.is_using_l3_schedule = ce),
      (l.last_budget_toggling_time_and_timezone = de),
      (l.lifetime_budget_safe_value_str = me),
      (l.lifetime_budget = pe),
      (l.lifetime_spent = _e),
      (l.lightweight_split_test = fe),
      (l.lightweight_split_test_options = ge),
      (l.mc_experience_config = he),
      (l.name = ye),
      (l.naming_template_custom_fields = Ce),
      (l.objective = be),
      (l.objective_graph_api = ve),
      (l.pacing_type = Se),
      (l.primary_attribution = Re),
      (l.is_pca_unified = Le),
      (l.is_pca_unifiable = Ee),
      (l.promoted_object = ke),
      (l.rf_campaign_type = Ie),
      (l.is_hp1_enabled = Te),
      (l.smart_promotion_type = De),
      (l.source_campaign_id = xe),
      (l.source_recommendation_type = $e),
      (l.source_object = Pe),
      (l.special_ad_categories = Ne),
      (l.special_ad_category = Me),
      (l.special_ad_category_country = we),
      (l.spend_cap = Ae),
      (l.spend_cap_safe_value_str = Fe),
      (l.start_time = Oe),
      (l.start_time_with_timezone = Be),
      (l.status = We),
      (l.stop_time = qe),
      (l.stop_time_with_timezone = Ue),
      (l.study_ids = Ve),
      (l.include_in_ad_study_id = He),
      (l.rf_prediction_id = Ge),
      (l.topline_id = ze),
      (l.updated_time = je),
      (l.yesterday_spent = Ke),
      (l.publish_object_DO_NOT_USE = Qe),
      (l.budget_strategy = Xe),
      (l.time_suggestion = Ye),
      (l.utils = Je),
      (l.is_full_funnel = Ze),
      (l.automation_unified_campaign_type = et),
      (l.include_in_ad_study_cell_id = tt));
  },
  98,
);
