__d(
  "CombinedAdgroup-resolvers",
  [
    "AdAccountIDConverter",
    "AdsAdObjectRelayIDUtils",
    "AdsDML",
    "AdsDMLQueryHandler_DerivedDataBase",
    "AdsDMLUtils",
    "AdsRelayReadInteropHostIDUtils",
    "AdsRelayReadInteropLogHostID",
    "AdsUEditorHostIDs",
    "LoadObject",
    "err",
    "ifRequired",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("AdsDML")
        .Query({ name: i.id, liveResolverDMLQuery: !0 })
        .Derived(function (e) {
          return e.data.L1Adgroup(e.vars.id, function (t) {
            return t != null
              ? {
                  adgroup: t,
                  adObjectLevel: e.vars.adObjectLevel,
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
        var e = r("ifRequired")("AdsAdgroupBulkEditStore", function (e) {
          return e;
        });
        return r("nullthrows")(
          e,
          "The Adgroup bulk edit store is not available. This likely means this data is being accessed outside of the L1 bulk edit flow.",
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
                  adgroup: r,
                  adObjectLevel: t.adObjectLevel,
                  hostID: t.hostID,
                  id: o(
                    "AdsRelayReadInteropHostIDUtils",
                  ).encodeRelayIDWithHostID(t.id, t.hostID, t.adObjectLevel),
                }
              : null;
          },
          store: e,
        });
      },
      c = function () {
        var e,
          t =
            (e = r("ifRequired")(
              "AdsEditingCreativeContainerAdgroupDraftFragmentsDataProvider",
              function (e) {
                return e;
              },
            )) == null
              ? void 0
              : e.toFluxStore();
        return r("nullthrows")(
          t,
          "The Creative editing store is not available. This likely means this data is being accessed outside of the creative editing flow.",
        );
      },
      d = o("AdsDMLQueryHandler_DerivedDataBase").modularLoader(
        function () {
          return [c()];
        },
        function (e) {
          var t,
            n = c(),
            a = n.getState().get(e.id);
          return (t =
            a == null
              ? void 0
              : a.map(function (t) {
                  return {
                    adgroup: t.toJS(),
                    adObjectLevel: e.adObjectLevel,
                    hostID: e.hostID,
                    id: o(
                      "AdsRelayReadInteropHostIDUtils",
                    ).encodeRelayIDWithHostID(e.id, e.hostID, e.adObjectLevel),
                  };
                })) != null
            ? t
            : r("LoadObject").withValue(null, { creatorModuleID: i.id });
        },
      ),
      m = o("AdsDML")
        .Query({ name: i.id, liveResolverDMLQuery: !0 })
        .Derived(function (e) {
          return d(e.vars);
        });
    function p(t) {
      return o("AdsDML").subscribeQueryLive(e, t);
    }
    function _(e) {
      var t = o("AdsRelayReadInteropHostIDUtils").decodeRelayIDWithHostID(e),
        n = t.adObjectLevel,
        a = t.hostID,
        l = t.id;
      if (
        (o("AdsRelayReadInteropLogHostID").maybeLogHostID(a, i.id),
        n != null &&
          n !== o("AdsAdObjectRelayIDUtils").AdsUEditorAdObjectLevels.ADGROUP)
      )
        return p({ adObjectLevel: n, hostID: a, id: l });
      switch (a) {
        case r("AdsUEditorHostIDs").EDITING:
        case r("AdsUEditorHostIDs").TEST_AND_LEARN:
          return p({ adObjectLevel: n, hostID: a, id: l });
        case r("AdsUEditorHostIDs").BULK_EDIT_DIALOG:
          return o("AdsDML").subscribeQueryLive(u(), {
            adObjectLevel: n,
            hostID: a,
            id: l,
          });
        case r("AdsUEditorHostIDs").EDITING_CREATIVE_CONTAINER:
          return o("AdsDML").subscribeQueryLive(m, {
            adObjectLevel: n,
            hostID: a,
            id: l,
          });
        case r("AdsUEditorHostIDs").CREATION:
        default:
          throw r("err")("Unhandled hostID " + a);
      }
    }
    function f(e) {
      return { id: e.adgroup.account_id };
    }
    function g(e) {
      return { id: o("AdAccountIDConverter").toActID(e.adgroup.account_id) };
    }
    function h(e) {
      return { id: e.adgroup.id };
    }
    function y(e) {
      var t = e.adgroup.source_ad_id;
      return t != null ? { id: t } : null;
    }
    function C(e) {
      return e.adgroup;
    }
    function b(e) {
      return e.adgroup.id;
    }
    function v(e) {
      return e.adgroup.adset_id;
    }
    function S(e) {
      return e.adgroup.campaign_id;
    }
    function R(e) {
      var t = e.hostID;
      return {
        id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
          e.adgroup.campaign_id,
          t,
          e.adObjectLevel,
        ),
      };
    }
    function L(e) {
      var t = e.hostID;
      return {
        id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
          e.adgroup.adset_id,
          t,
          e.adObjectLevel,
        ),
      };
    }
    function E(e) {
      return e.adgroup.creative;
    }
    function k(e) {
      return e.adgroup.metadata;
    }
    function I(e) {
      return e.adgroup.name;
    }
    function T(e) {
      return e.adgroup.conversion_specs;
    }
    function D(e) {
      return e.adgroup.source_ad_id;
    }
    function x(e) {
      var t = e.adgroup.source_ad_id;
      return e == null || t == null
        ? null
        : {
            id: o("AdsRelayReadInteropHostIDUtils").encodeRelayIDWithHostID(
              t,
              e.hostID,
              e.adObjectLevel,
            ),
          };
    }
    function $(e) {
      return e.adgroup.tracking_and_conversion_with_defaults;
    }
    function P(e) {
      return e.adgroup.updated_time;
    }
    function N(e) {
      return e.adgroup.creative_asset_groups_spec;
    }
    function M(e) {
      return e.adgroup.creative_automation_spec;
    }
    function w(e) {
      return e.adgroup.ad_review_feedback;
    }
    function A(e) {
      return e.adgroup.account_id;
    }
    function F(e) {
      return e.adgroup.ad_active_time;
    }
    function O(e) {
      return e.adgroup.ad_schedule_end_time;
    }
    function B(e) {
      return e.adgroup.ad_schedule_start_time;
    }
    function W(e) {
      return e.adgroup.adgroup_status;
    }
    function q(e) {
      return e.adgroup.adset;
    }
    function U(e) {
      return e.adgroup.bid_amount;
    }
    function V(e) {
      return e.adgroup.bid_info;
    }
    function H(e) {
      return e.adgroup.bid_type;
    }
    function G(e) {
      return e.adgroup.can_aggregate_social_feedback_on_edit;
    }
    function z(e) {
      return e.adgroup.conversion_domain;
    }
    function j(e) {
      return e.adgroup.created_time;
    }
    function K(e) {
      return e.adgroup.creative_link_url;
    }
    function Q(e) {
      return e.adgroup.ctv_website_url;
    }
    function X(e) {
      return e.adgroup.delivery_info;
    }
    function Y(e) {
      return e.adgroup.delivery_status;
    }
    function J(e) {
      return e.adgroup.demolink_hash;
    }
    function Z(e) {
      return e.adgroup.display_sequence;
    }
    function ee(e) {
      return e.adgroup.effective_status;
    }
    function te(e) {
      return e.adgroup.engagement_audience;
    }
    function ne(e) {
      return e.adgroup.id;
    }
    function re(e) {
      return e.adgroup.creative_delivery_push;
    }
    function oe(e) {
      return e.adgroup.creative_audience_pairing_persona;
    }
    function ae(e) {
      return e.adgroup.include_in_ad_study_cell_id;
    }
    function ie(e) {
      return e.adgroup.include_in_ad_study_id;
    }
    function le(e) {
      return e.adgroup.is_creative_flex_feature_aware;
    }
    function se(e) {
      return e.adgroup.is_organic_ad_joint_optimized === 1;
    }
    function ue(e) {
      return e.adgroup.is_eligible_for_message_editing;
    }
    function ce(e) {
      return e.adgroup.last_updated_by_app_id;
    }
    function de(e) {
      return e.adgroup.lightweight_split_test;
    }
    function me(e) {
      return e.adgroup.lightweight_split_test_options;
    }
    function pe(e) {
      return e.adgroup.manual_review_requested;
    }
    function _e(e) {
      return e.adgroup.biz_ai_enabled_state;
    }
    function fe(e) {
      return e.adgroup.meta_reward_adgroup_status;
    }
    function ge(e) {
      return e.adgroup.naming_template_custom_fields;
    }
    function he(e) {
      return e.adgroup.priority;
    }
    function ye(e) {
      return e.adgroup.review_config;
    }
    function Ce(e) {
      return e.adgroup.shops_ads_metadata_tags;
    }
    function be(e) {
      return e.adgroup.source_app_id;
    }
    function ve(e) {
      return e.adgroup.status;
    }
    function Se(e) {
      return e.adgroup.targeting;
    }
    function Re(e) {
      return e.adgroup.tracking_specs;
    }
    function Le(e) {
      return e.adgroup.view_tags;
    }
    function Ee(e) {
      return {
        adgroup_id: e.adgroup.id,
        adObjectLevel: e.adObjectLevel,
        hostID: e.hostID,
      };
    }
    function ke(e) {
      return e.adgroup.placement;
    }
    function Ie(e) {
      return {
        adObjectLevel: e.adObjectLevel,
        hostID: e.hostID,
        id: e.adgroup.id,
      };
    }
    function Te(e) {
      return { id: e.id };
    }
    ((l.CombinedAdgroup = _),
      (l.ad_account = f),
      (l.server_ad_account_ref = g),
      (l.server_adgroup = h),
      (l.source_server_adgroup = y),
      (l.self = C),
      (l.ad_object_id = b),
      (l.adset_id = v),
      (l.campaign_id = S),
      (l.combined_campaign_group = R),
      (l.combined_campaign = L),
      (l.creative = E),
      (l.metadata = k),
      (l.name = I),
      (l.conversion_specs = T),
      (l.source_ad_id = D),
      (l.source_object = x),
      (l.tracking_and_conversion_with_defaults = $),
      (l.updated_time = P),
      (l.creative_asset_groups_spec = N),
      (l.creative_automation_spec = M),
      (l.ad_review_feedback = w),
      (l.account_id = A),
      (l.ad_active_time = F),
      (l.ad_schedule_end_time = O),
      (l.ad_schedule_start_time = B),
      (l.adgroup_status = W),
      (l.adset = q),
      (l.bid_amount = U),
      (l.bid_info = V),
      (l.bid_type = H),
      (l.can_aggregate_social_feedback_on_edit = G),
      (l.conversion_domain = z),
      (l.created_time = j),
      (l.creative_link_url = K),
      (l.ctv_website_url = Q),
      (l.delivery_info = X),
      (l.delivery_status = Y),
      (l.demolink_hash = J),
      (l.display_sequence = Z),
      (l.effective_status = ee),
      (l.engagement_audience = te),
      (l.adgroup_id = ne),
      (l.creative_delivery_push = re),
      (l.creative_audience_pairing_persona = oe),
      (l.include_in_ad_study_cell_id = ae),
      (l.include_in_ad_study_id = ie),
      (l.is_creative_flex_feature_aware = le),
      (l.is_organic_ad_joint_optimized = se),
      (l.is_eligible_for_message_editing = ue),
      (l.last_updated_by_app_id = ce),
      (l.lightweight_split_test = de),
      (l.lightweight_split_test_options = me),
      (l.manual_review_requested = pe),
      (l.biz_ai_enabled_state = _e),
      (l.meta_reward_adgroup_status = fe),
      (l.naming_template_custom_fields = ge),
      (l.priority = he),
      (l.review_config = ye),
      (l.shops_ads_metadata_tags = Ce),
      (l.source_app_id = be),
      (l.status = ve),
      (l.targeting = Se),
      (l.tracking_specs = Re),
      (l.view_tags = Le),
      (l.semantic_fields = Ee),
      (l.placement = ke),
      (l.utils = Ie),
      (l.catalog_ui = Te));
  },
  98,
);
