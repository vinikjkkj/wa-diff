__d(
  "AdDeliveryStatusUtil",
  [
    "AdLearningStageExitReasonUtils.facebook",
    "AdproRegionalRegulatedCategory",
    "AdsAPIFatigueScoreLevel",
    "AdsAemMaeDAOEIneligibleScenario",
    "AdsAemMaeRoMaeIneligibleScenario",
    "AdsDeliveryCreativeFatigueRecommendationType",
    "AdsDeliveryInsightsLearningStageStatus",
    "AdsDeliveryMidflightCreativeLimitedGuidanceCardVariant",
    "AdsDeliveryReviewStatus",
    "AdsMAEAEMv2IneligibleReasonUtils.facebook",
    "AdsMAIIneligibleReasonUtils.facebook",
    "AdsManagerDeliveryStatus",
    "AdsManagerDeliverySubstatus",
    "BusinessVerificationStatus",
    "CTXRestrictedDataAdsManagerWarningEntityUtils.facebook",
    "FBLogger",
    "SKANReadinessStatus",
    "SignalsDataSourcesEnumUtils.facebook",
    "SignalsDiagnosticEventEnumUtils.facebook",
    "SignalsIntegrityMandatorySelfCatState",
    "TypeCoercionUtils",
    "WhatsAppBusinessHSMRejectionReason",
    "WhatsAppBusinessHSMStatus",
    "enumUtils",
    "getJSEnumSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t =
        e == null
          ? null
          : o("enumUtils").coerceKey(
              e,
              r("SignalsIntegrityMandatorySelfCatState"),
            );
      return t == null ? null : r("SignalsIntegrityMandatorySelfCatState")[t];
    }
    function s(e) {
      switch (e) {
        case "NOT_FEATURE_LIMITED":
          return "not_feature_limited";
        case "PERMANENTLY_FEATURE_LIMITED":
          return "permanently_feature_limited";
        case "TEMPORARILY_FEATURE_LIMITED":
          return "temporarily_feature_limited";
        default:
          return (
            r("FBLogger")("relay_ads_manager")
              .blameToPreviousFrame()
              .mustfix(
                "Unsupported value for messenger_page_messaging_feature_limit, got %s",
                e,
              ),
            e
          );
      }
    }
    function u(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e
              .map(function (e) {
                var t = e.event_name,
                  n = e.restriction_status;
                return t == null || n == null
                  ? null
                  : { event_name: t, restriction_status: String(n) };
              })
              .filter(Boolean)) != null
        ? t
        : [];
    }
    function c(e) {
      var t, n, a, i, l, s, u, c, d, m, p, _, f;
      if (e != null)
        return {
          cas_segment: (t = e.cas_segment) != null ? t : void 0,
          conversions: e.conversions,
          current_budget_prediction:
            e.current_budget_prediction != null &&
            e.current_budget_prediction.budget != null &&
            e.current_budget_prediction.predicted_daily_conversions != null &&
            e.current_budget_prediction.predicted_days_to_exit != null
              ? {
                  budget: e.current_budget_prediction.budget,
                  predicted_daily_conversions:
                    e.current_budget_prediction.predicted_daily_conversions,
                  predicted_days_to_exit:
                    e.current_budget_prediction.predicted_days_to_exit,
                }
              : void 0,
          dynamic_lp_conversions_threshold:
            (n = e.dynamic_lp_conversions_threshold) != null ? n : void 0,
          dynamic_lp_days_threshold:
            (a = e.dynamic_lp_days_threshold) != null ? a : void 0,
          dynamic_lp_status:
            (i = r("getJSEnumSafe")(
              r("AdsDeliveryInsightsLearningStageStatus"),
              e.dynamic_lp_status,
            )) != null
              ? i
              : void 0,
          exit_reason:
            (l = o("AdLearningStageExitReasonUtils.facebook").toJSEnum(
              e.exit_reason,
            )) != null
              ? l
              : void 0,
          is_one_to_one_cbo_budget:
            (s = e.is_one_to_one_cbo_budget) != null ? s : void 0,
          last_sig_edit_ts: (u = e.last_sig_edit_ts) != null ? u : void 0,
          performance_indicator:
            (c = e.performance_indicator) != null ? c : void 0,
          prediction_curve_budgets:
            (d = e.prediction_curve_budgets) != null ? d : void 0,
          prediction_curve_daily_conversions:
            (m = e.prediction_curve_daily_conversions) != null ? m : void 0,
          recommended_budget_prediction:
            e.recommended_budget_prediction != null &&
            e.recommended_budget_prediction.budget != null &&
            e.recommended_budget_prediction.predicted_daily_conversions !=
              null &&
            e.recommended_budget_prediction.predicted_days_to_exit != null
              ? {
                  budget: e.recommended_budget_prediction.budget,
                  predicted_daily_conversions:
                    e.recommended_budget_prediction.predicted_daily_conversions,
                  predicted_days_to_exit:
                    e.recommended_budget_prediction.predicted_days_to_exit,
                }
              : void 0,
          remaining_conversions_needed:
            (p = e.remaining_conversions_needed) != null ? p : void 0,
          sigedit_removal: (_ = e.sigedit_removal) != null ? _ : void 0,
          status:
            (f = r("getJSEnumSafe")(
              r("AdsDeliveryInsightsLearningStageStatus"),
              e.status,
            )) != null
              ? f
              : void 0,
        };
    }
    function d(e) {
      return o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
        e == null
          ? void 0
          : e.map(function (e) {
              var t;
              return {
                adgroup_issues_info: (t =
                  o("TypeCoercionUtils")).coerceEmptyArrayToUndefined(
                  e.adgroup_issues_info.map(function (e) {
                    return o("TypeCoercionUtils").coerceNonMaybeValue(
                      e.ad_object_spec,
                      "warningStatuses[].adgroup_issues_info[].ad_object_spec",
                      i.id,
                    );
                  }),
                ),
                campaign_issues_info: t.coerceEmptyArrayToUndefined(
                  e.campaign_issues_info.map(function (e) {
                    return o("TypeCoercionUtils").coerceNonMaybeValue(
                      e.ad_object_spec,
                      "warningStatuses[].campaign_issues_info[].ad_object_spec",
                      i.id,
                    );
                  }),
                ),
                children: t.coerceEmptyArrayToUndefined(
                  e.children.map(function (e) {
                    return {
                      adgroup_issues_info: o(
                        "TypeCoercionUtils",
                      ).coerceEmptyArrayToUndefined(
                        e.adgroup_issues_info.map(function (e) {
                          return o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.ad_object_spec,
                            "warningStatuses[].children[].adgroup_issues_info[].ad_object_spec",
                            i.id,
                          );
                        }),
                      ),
                      id: o("TypeCoercionUtils").coerceNonMaybeValue(
                        e.object_id,
                        "warningStatuses[].children[].object_id",
                        i.id,
                      ),
                      substatuses: e.substatuses.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdsManagerDeliverySubstatus"),
                            e,
                          ),
                          "warningStatuses[].children[].substatuses[]",
                          i.id,
                        );
                      }),
                    };
                  }),
                ),
                id: t.coerceNonMaybeValue(
                  e.object_id,
                  "warningStatuses[].object_id",
                  i.id,
                ),
                substatuses: e.substatuses.map(function (e) {
                  return o("TypeCoercionUtils").coerceNonMaybeValue(
                    r("getJSEnumSafe")(r("AdsManagerDeliverySubstatus"), e),
                    "warningStatuses[].substatuses[]",
                    i.id,
                  );
                }),
              };
            }),
      );
    }
    function m(e) {
      return e == null
        ? null
        : o("TypeCoercionUtils").coerceEmptyArrayToUndefined(
            e
              .map(function (e) {
                var t = e == null ? void 0 : e.campaign_id,
                  n = e == null ? void 0 : e.campaign_name,
                  r = e == null ? void 0 : e.dataset_id,
                  o = e == null ? void 0 : e.optimized_event;
                return t == null || n == null || r == null || o == null
                  ? null
                  : {
                      campaign_id: t,
                      campaign_name: n,
                      dataset_id: r,
                      optimized_event: o,
                    };
              })
              .filter(Boolean),
          );
    }
    function p(e) {
      var t;
      if (e != null)
        return {
          latest_update_time: o("TypeCoercionUtils").coerceNonMaybeValue(
            e.latest_update_time,
            "extra_data.pending_review_status_info.latest_update_time",
            i.id,
          ),
          review_status:
            e.review_status != null &&
            (t = o("enumUtils").coerce(
              e.review_status,
              r("AdsDeliveryReviewStatus"),
            )) != null
              ? t
              : void 0,
        };
    }
    function _(e) {
      return {
        age_block_partial_delivery_info:
          (e == null ? void 0 : e.age_block_partial_delivery_info) != null
            ? {
                is_appeal_eligible:
                  e.age_block_partial_delivery_info.is_appeal_eligible,
                is_product_vt: e.age_block_partial_delivery_info.is_product_vt,
                policy_name: e.age_block_partial_delivery_info.policy_name,
                rule_name: e.age_block_partial_delivery_info.rule_name,
              }
            : void 0,
        alcohol_block_partial_delivery_info:
          (e == null ? void 0 : e.alcohol_block_partial_delivery_info) != null
            ? {
                is_appeal_eligible:
                  e.alcohol_block_partial_delivery_info.is_appeal_eligible,
              }
            : void 0,
        fips_age_geo_block_partial_delivery_info:
          (e == null ? void 0 : e.fips_age_geo_block_partial_delivery_info) !=
          null
            ? {
                is_appeal_eligible:
                  e.fips_age_geo_block_partial_delivery_info.is_appeal_eligible,
                policy_name:
                  e.fips_age_geo_block_partial_delivery_info.policy_name,
                rule_name: e.fips_age_geo_block_partial_delivery_info.rule_name,
              }
            : void 0,
      };
    }
    function f(e) {
      var t, n, r, o, a, i, l, s, c, d, m, p;
      if (e != null)
        return {
          affected_conversion_data_sources:
            (t =
              (n = e.affected_conversion_data_sources) == null
                ? void 0
                : n.map(function (e) {
                    return babelHelpers.extends({}, e, {
                      cen_restricted_events: u(e.cen_restricted_events),
                    });
                  })) != null
              ? t
              : [],
          affected_targeting_data_sources:
            (r =
              (o = e.affected_targeting_data_sources) == null
                ? void 0
                : o.map(function (e) {
                    return babelHelpers.extends({}, e, {
                      cen_restricted_events: u(e.cen_restricted_events),
                    });
                  })) != null
              ? r
              : [],
          current_eu_eligibility:
            (a = e.current_eu_eligibility) != null ? a : void 0,
          current_row_eligibility:
            (i = e.current_row_eligibility) != null ? i : void 0,
          future_eu_eligibility:
            (l = e.future_eu_eligibility) != null ? l : void 0,
          future_row_eligibility:
            (s = e.future_row_eligibility) != null ? s : void 0,
          grace_period_days_remaining:
            (c = e.grace_period_days_remaining) != null ? c : void 0,
          remaining_days_until_enforcement:
            (d = e.remaining_days_until_enforcement) != null ? d : 0,
          restricted_conversion_data_source_ids:
            (m = e.restricted_conversion_data_source_ids) != null ? m : [],
          restricted_targeting_data_source_ids:
            (p = e.restricted_targeting_data_source_ids) != null ? p : [],
        };
    }
    function g(t) {
      var n,
        a,
        l,
        u,
        g,
        h,
        y,
        C,
        b,
        v,
        S,
        R,
        L,
        E,
        k,
        I,
        T,
        D,
        x,
        $,
        P,
        N,
        M,
        w,
        A,
        F,
        O,
        B,
        W,
        q,
        U,
        V,
        H,
        G,
        z,
        j,
        K,
        Q,
        X,
        Y,
        J,
        Z,
        ee,
        te,
        ne,
        re,
        oe,
        ae,
        ie,
        le,
        se,
        ue,
        ce,
        de,
        me,
        pe,
        _e,
        fe,
        ge,
        he,
        ye,
        Ce,
        be,
        ve,
        Se,
        Re,
        Le,
        Ee,
        ke,
        Ie,
        Te,
        De,
        xe,
        $e,
        Pe,
        Ne,
        Me,
        we,
        Ae,
        Fe,
        Oe,
        Be,
        We,
        qe,
        Ue,
        Ve,
        He,
        Ge,
        ze,
        je,
        Ke,
        Qe,
        Xe,
        Ye,
        Je,
        Ze,
        et,
        tt,
        nt,
        rt,
        ot,
        at,
        it,
        lt,
        st,
        ut,
        ct,
        dt,
        mt,
        pt,
        _t,
        ft,
        gt,
        ht,
        yt,
        Ct,
        bt,
        vt,
        St,
        Rt,
        Lt,
        Et,
        kt,
        It,
        Tt,
        Dt,
        xt,
        $t,
        Pt,
        Nt,
        Mt,
        wt,
        At,
        Ft,
        Ot,
        Bt,
        Wt,
        qt,
        Ut,
        Vt,
        Ht,
        Gt,
        zt,
        jt,
        Kt,
        Qt,
        Xt,
        Yt,
        Jt,
        Zt,
        en,
        tn,
        nn,
        rn,
        on,
        an,
        ln,
        sn,
        un,
        cn,
        dn,
        mn,
        pn,
        _n,
        fn,
        gn,
        hn,
        yn,
        Cn,
        bn,
        vn,
        Sn,
        Rn,
        Ln,
        En,
        kn,
        In,
        Tn,
        Dn,
        xn,
        $n,
        Pn,
        Nn,
        Mn,
        wn,
        An,
        Fn,
        On,
        Bn,
        Wn,
        qn,
        Un,
        Vn = _(t.extra_data);
      return {
        extra_data:
          t.extra_data != null
            ? o(
                "TypeCoercionUtils",
              ).coerceObjectWithNullAndEmptyArraysToUndefined({
                account_spend_limit_cap:
                  (n = o("TypeCoercionUtils").coerceMaybeStringToNumber(
                    (a = t.extra_data) == null
                      ? void 0
                      : a.account_spend_limit_cap_str,
                  )) != null
                    ? n
                    : void 0,
                ad_limit_reached_info:
                  ((l = t.extra_data) == null
                    ? void 0
                    : l.ad_limit_reached_info) != null
                    ? {
                        page_id: o(
                          "TypeCoercionUtils",
                        ).coerceMaybeStringToNumber(
                          (u = t.extra_data) == null ||
                            (u = u.ad_limit_reached_info) == null
                            ? void 0
                            : u.page_id,
                        ),
                        page_name: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (g = t.extra_data) == null ||
                            (g = g.ad_limit_reached_info) == null
                            ? void 0
                            : g.page_name,
                          "extra_data.ad_limit_reached_info.page_name",
                          i.id,
                        ),
                      }
                    : void 0,
                adgroup_issues_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (h = t.extra_data) == null
                    ? void 0
                    : h.adgroup_issues_info.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.ad_object_spec,
                          "extra_data.ad_limit_reached_info.adgroup_issues_info[].ad_object_spec",
                          i.id,
                        );
                      }),
                ),
                adgroup_validation_errors: void 0,
                aem_eligibility_will_lose_below_ate_threshold:
                  (y =
                    (C = t.extra_data) == null
                      ? void 0
                      : C.aem_eligibility_will_lose_below_ate_threshold) != null
                    ? y
                    : void 0,
                aem_skan_discrepancy_by_channel_info:
                  ((b = t.extra_data) == null
                    ? void 0
                    : b.aem_skan_discrepancy_by_channel_info) != null
                    ? {
                        aem_channel:
                          (v = t.extra_data) == null ||
                          (v = v.aem_skan_discrepancy_by_channel_info) == null
                            ? void 0
                            : v.aem_channel,
                        issue_type:
                          (S = t.extra_data) == null ||
                          (S = S.aem_skan_discrepancy_by_channel_info) == null
                            ? void 0
                            : S.issue_type,
                        skan_channel:
                          (R = t.extra_data) == null ||
                          (R = R.aem_skan_discrepancy_by_channel_info) == null
                            ? void 0
                            : R.skan_channel,
                      }
                    : void 0,
                age_block_partial_delivery_info:
                  Vn.age_block_partial_delivery_info,
                alcohol_block_partial_delivery_info:
                  Vn.alcohol_block_partial_delivery_info,
                app_id:
                  (L = (E = t.extra_data) == null ? void 0 : E.app_id) != null
                    ? L
                    : void 0,
                are_all_children_preparing:
                  (k = t.extra_data) == null
                    ? void 0
                    : k.are_all_children_preparing,
                auction_overlap_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (I = t.extra_data) == null ||
                    (I = I.auction_overlap_info) == null
                    ? void 0
                    : I.map(function (e) {
                        return {
                          id: o("TypeCoercionUtils").coerceNonMaybeValue(
                            e.campaign_id,
                            "extra_data.auction_overlap_info[].campaign_id",
                            i.id,
                          ),
                          is_worst_performing: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.is_worst_performing,
                            "extra_data.auction_overlap_info[].is_worst_performing",
                            i.id,
                          ),
                        };
                      }),
                ),
                australia_finserv_beneficiary_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (T = t.extra_data) == null
                    ? void 0
                    : T.australia_finserv_beneficiary_entity_status,
                ),
                australia_finserv_payer_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (D = t.extra_data) == null
                    ? void 0
                    : D.australia_finserv_payer_entity_status,
                ),
                campaign_count:
                  (x = t.extra_data) == null ? void 0 : x.campaign_count,
                campaign_group_issues_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  ($ = t.extra_data) == null
                    ? void 0
                    : $.campaign_group_issues_info.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.ad_object_spec,
                          "extra_data.campaign_group_issues_info[].ad_object_spec",
                          i.id,
                        );
                      }),
                ),
                campaign_group_validation_errors: void 0,
                campaign_issues_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (P = t.extra_data) == null
                    ? void 0
                    : P.campaign_issues_info.map(function (e) {
                        return o("TypeCoercionUtils").coerceNonMaybeValue(
                          e.ad_object_spec,
                          "extra_data.campaign_issues_info[].ad_object_spec",
                          i.id,
                        );
                      }),
                ),
                campaign_validation_errors: void 0,
                can_user_edit_billing:
                  (N =
                    (M = t.extra_data) == null
                      ? void 0
                      : M.can_user_edit_billing) != null
                    ? N
                    : void 0,
                cbo_inconsistent_bid_strategy_campaign_ids: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (w = t.extra_data) == null
                    ? void 0
                    : w.cbo_inconsistent_bid_strategy_campaign_ids,
                ),
                children_error_statuses:
                  (A = d(
                    (F = t.extra_data) == null
                      ? void 0
                      : F.children_error_statuses_v2,
                  )) != null
                    ? A
                    : void 0,
                children_warning_statuses:
                  (O = d(
                    (B = t.extra_data) == null
                      ? void 0
                      : B.children_warning_statuses_v2,
                  )) != null
                    ? O
                    : void 0,
                compliance_regulated_regions:
                  (W =
                    (q = t.extra_data) == null
                      ? void 0
                      : q.compliance_regulated_regions) != null
                    ? W
                    : [],
                cost_limited_eligibility_version:
                  (U = t.extra_data) == null
                    ? void 0
                    : U.cost_limited_eligibility_version,
                creative_fatigue_delivery_extra_info:
                  ((V = t.extra_data) == null
                    ? void 0
                    : V.creative_fatigue_extra_data) != null
                    ? o("TypeCoercionUtils").coerceObjectToUndefined({
                        campaign_id:
                          (H = t.extra_data) == null ||
                          (H = H.creative_fatigue_extra_data) == null
                            ? void 0
                            : H.campaign_id,
                        card_variant: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r(
                              "AdsDeliveryMidflightCreativeLimitedGuidanceCardVariant",
                            ),
                            (G = t.extra_data) == null ||
                              (G = G.creative_fatigue_extra_data) == null
                              ? void 0
                              : G.card_variant,
                          ),
                          "extra_data.creative_fatigue_extra_data.card_variant",
                          i.id,
                        ),
                        fatigue_recommendation_type: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdsDeliveryCreativeFatigueRecommendationType"),
                            (z = t.extra_data) == null ||
                              (z = z.creative_fatigue_extra_data) == null
                              ? void 0
                              : z.fatigue_recommendation_type,
                          ),
                          "extra_data.creative_fatigue_extra_data.fatigue_recommendation_type",
                          i.id,
                        ),
                        fatigue_score_level: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          r("getJSEnumSafe")(
                            r("AdsAPIFatigueScoreLevel"),
                            (j = t.extra_data) == null ||
                              (j = j.creative_fatigue_extra_data) == null
                              ? void 0
                              : j.fatigue_score_level,
                          ),
                          "extra_data.creative_fatigue_extra_data.fatigue_score_level",
                          i.id,
                        ),
                        generated_images_urls:
                          (K =
                            (Q = t.extra_data) == null ||
                            (Q = Q.creative_fatigue_extra_data) == null
                              ? void 0
                              : Q.generated_images_urls) != null
                            ? K
                            : [],
                        is_genai_eligible:
                          (X = t.extra_data) == null ||
                          (X = X.creative_fatigue_extra_data) == null
                            ? void 0
                            : X.is_genai_eligible,
                        is_hero:
                          (Y = t.extra_data) == null ||
                          (Y = Y.creative_fatigue_extra_data) == null
                            ? void 0
                            : Y.is_hero,
                        qe_check_required:
                          (J = t.extra_data) == null ||
                          (J = J.creative_fatigue_extra_data) == null
                            ? void 0
                            : J.qe_check_required,
                        show_as_creative_limited: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Z = t.extra_data) == null ||
                            (Z = Z.creative_fatigue_extra_data) == null
                            ? void 0
                            : Z.show_as_creative_limited,
                          "extra_data.creative_fatigue_extra_data.show_as_creative_limited",
                          i.id,
                        ),
                      })
                    : null,
                ctx_restricted_data_entities: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (ee = t.extra_data) == null
                    ? void 0
                    : ee.ctx_restricted_data_entities.map(function (e) {
                        return o(
                          "CTXRestrictedDataAdsManagerWarningEntityUtils.facebook",
                        ).toJSEnum(e);
                      }),
                ),
                currency: (te = t.extra_data) == null ? void 0 : te.currency,
                da_oe_ineligible_scenario:
                  (ne = t.extra_data) != null && ne.da_oe_ineligible_scenario
                    ? {
                        catalog_id: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (re = t.extra_data) == null ||
                            (re = re.da_oe_ineligible_scenario) == null
                            ? void 0
                            : re.catalog_id,
                        ),
                        da_oe_ineligible_scenario:
                          (oe = r("getJSEnumSafe")(
                            r("AdsAemMaeDAOEIneligibleScenario"),
                            (ae = t.extra_data) == null ||
                              (ae = ae.da_oe_ineligible_scenario) == null
                              ? void 0
                              : ae.da_oe_ineligible_scenario,
                          )) != null
                            ? oe
                            : void 0,
                        ro_mae_ineligible_scenario:
                          (ie = r("getJSEnumSafe")(
                            r("AdsAemMaeRoMaeIneligibleScenario"),
                            (le = t.extra_data) == null ||
                              (le = le.da_oe_ineligible_scenario) == null
                              ? void 0
                              : le.ro_mae_ineligible_scenario,
                          )) != null
                            ? ie
                            : void 0,
                        universal_link: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (se = t.extra_data) == null ||
                            (se = se.da_oe_ineligible_scenario) == null
                            ? void 0
                            : se.universal_link,
                        ),
                      }
                    : void 0,
                days_left_in_aem_grace_period:
                  (ue =
                    (ce = t.extra_data) == null
                      ? void 0
                      : ce.days_left_in_aem_grace_period) != null
                    ? ue
                    : void 0,
                dead_link:
                  ((de = t.extra_data) == null ? void 0 : de.dead_link) != null
                    ? o("TypeCoercionUtils").coerceObjectToUndefined({
                        adgroup_dead_link_info_dict:
                          (me = t.extra_data) == null ||
                          (me = me.dead_link) == null
                            ? void 0
                            : me.adgroup_dead_link_info_dict.map(function (e) {
                                return {
                                  key: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    e.key,
                                    "extra_data.dead_link.adgroup_dead_link_info_dict[].key",
                                    i.id,
                                  ),
                                  value: o(
                                    "TypeCoercionUtils",
                                  ).coerceNonMaybeValue(
                                    e.value,
                                    "extra_data.dead_link.adgroup_dead_link_info_dict[].value",
                                    i.id,
                                  ),
                                };
                              }),
                        failure_rate: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (pe = t.extra_data) == null ||
                            (pe = pe.dead_link) == null
                            ? void 0
                            : pe.failure_rate,
                          "extra_data.dead_link.failure_rate",
                          i.id,
                        ),
                        primary_adgroup_id: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (_e = t.extra_data) == null ||
                            (_e = _e.dead_link) == null
                            ? void 0
                            : _e.primary_ad_group_id,
                          "extra_data.dead_link.primary_ad_group_id",
                          i.id,
                        ),
                        status: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (fe = t.extra_data) == null ||
                            (fe = fe.dead_link) == null
                            ? void 0
                            : fe.status,
                          "extra_data.dead_link.status",
                          i.id,
                        ),
                      })
                    : void 0,
                default_whatsapp_phone_number:
                  (ge =
                    (he = t.extra_data) == null
                      ? void 0
                      : he.default_whatsapp_phone_number) != null
                    ? ge
                    : void 0,
                dsa_beneficiary:
                  (ye = t.extra_data) == null ? void 0 : ye.dsa_beneficiary,
                dsa_payor: (Ce = t.extra_data) == null ? void 0 : Ce.dsa_payor,
                financial_service_value_blocked_limited_delivery_info:
                  ((be = t.extra_data) == null
                    ? void 0
                    : be.financial_service_value_blocked_limited_delivery_info) !=
                  null
                    ? {
                        limited_delivery_data_source_ids:
                          (ve =
                            (Se = t.extra_data) == null
                              ? void 0
                              : Se
                                  .financial_service_value_blocked_limited_delivery_info
                                  .limited_delivery_data_source_ids) != null
                            ? ve
                            : [],
                      }
                    : void 0,
                fips_age_geo_block_partial_delivery_info:
                  Vn.fips_age_geo_block_partial_delivery_info,
                has_ad_account_write_permission:
                  (Re =
                    (Le = t.extra_data) == null
                      ? void 0
                      : Le.has_ad_account_write_permission) != null
                    ? Re
                    : void 0,
                india_finserv_beneficiary_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (Ee = t.extra_data) == null
                    ? void 0
                    : Ee.india_finserv_beneficiary_entity_status,
                ),
                india_finserv_payer_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (ke = t.extra_data) == null
                    ? void 0
                    : ke.india_finserv_payer_entity_status,
                ),
                is_ctxmd: (Ie = t.extra_data) == null ? void 0 : Ie.is_ctxmd,
                is_declaration_error:
                  (Te = t.extra_data) == null
                    ? void 0
                    : Te.is_declaration_error,
                is_invalid_beneficiary_error:
                  (De = t.extra_data) == null
                    ? void 0
                    : De.is_invalid_beneficiary_error,
                is_live_video_ad:
                  (xe = t.extra_data) == null ? void 0 : xe.is_live_video_ad,
                is_prepaid_funds_account:
                  ($e =
                    (Pe = t.extra_data) == null
                      ? void 0
                      : Pe.is_prepaid_funds_account) != null
                    ? $e
                    : void 0,
                learning_stage_info: c(
                  (Ne = t.extra_data) == null ? void 0 : Ne.learning_stage_info,
                ),
                live_video_no_live_delivery_status_info:
                  ((Me = t.extra_data) == null
                    ? void 0
                    : Me.live_video_no_live_delivery_status_info) != null
                    ? {
                        go_live_ddl: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (we = t.extra_data) == null ||
                            (we = we.live_video_no_live_delivery_status_info) ==
                              null
                            ? void 0
                            : we.go_live_ddl,
                          "extra_data.live_video_no_live_delivery_status_info.go_live_ddl",
                          i.id,
                        ),
                        is_live_on_fb: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Ae = t.extra_data) == null ||
                            (Ae = Ae.live_video_no_live_delivery_status_info) ==
                              null
                            ? void 0
                            : Ae.is_live_on_fb,
                          "extra_data.live_video_no_live_delivery_status_info.is_live_on_fb",
                          i.id,
                        ),
                        live_video_id:
                          (Fe = t.extra_data) == null ||
                          (Fe = Fe.live_video_no_live_delivery_status_info) ==
                            null
                            ? void 0
                            : Fe.live_video_id,
                        profile_id:
                          (Oe = t.extra_data) == null ||
                          (Oe = Oe.live_video_no_live_delivery_status_info) ==
                            null
                            ? void 0
                            : Oe.profile_id,
                      }
                    : void 0,
                mae_aemv2_ineligible_reasons: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Be = t.extra_data) == null
                    ? void 0
                    : Be.mae_aemv2_ineligible_reasons.map(function (e) {
                        return o(
                          "AdsMAEAEMv2IneligibleReasonUtils.facebook",
                        ).toJSEnum(e);
                      }),
                ),
                mai_aemv2_ineligible_reasons: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (We = t.extra_data) == null
                    ? void 0
                    : We.mai_aemv2_ineligible_reasons.map(function (e) {
                        return o(
                          "AdsMAIIneligibleReasonUtils.facebook",
                        ).toJSEnum(e);
                      }),
                ),
                messenger_page_messaging_feature_limit:
                  (qe = t.extra_data) != null &&
                  qe.messenger_page_messaging_feature_limit
                    ? {
                        messaging_feature_limit_duration:
                          (Ue =
                            (Ve = t.extra_data) == null ||
                            (Ve = Ve.messenger_page_messaging_feature_limit) ==
                              null
                              ? void 0
                              : Ve.messaging_feature_limit_duration) != null
                            ? Ue
                            : void 0,
                        messaging_feature_limit_type: s(
                          (He = t.extra_data) == null ||
                            (He = He.messenger_page_messaging_feature_limit) ==
                              null
                            ? void 0
                            : He.messaging_feature_limit_type,
                        ),
                        messaging_violation_type:
                          (Ge =
                            (ze = t.extra_data) == null ||
                            (ze = ze.messenger_page_messaging_feature_limit) ==
                              null
                              ? void 0
                              : ze.messaging_violation_type) != null
                            ? Ge
                            : void 0,
                      }
                    : void 0,
                multi_ad_account_over_skan_campaign_limits_info:
                  ((je = t.extra_data) == null
                    ? void 0
                    : je.multi_ad_account_over_skan_campaign_limits_info) !=
                  null
                    ? {
                        campaign_ids_this_account:
                          (Ke = t.extra_data) == null ||
                          (Ke =
                            Ke.multi_ad_account_over_skan_campaign_limits_info) ==
                            null
                            ? void 0
                            : Ke.campaign_ids_this_account,
                        error_code:
                          (Qe =
                            (Xe = t.extra_data) == null ||
                            (Xe =
                              Xe.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                              ? void 0
                              : Xe.error_code) != null
                            ? Qe
                            : void 0,
                        ios_14_plus_campaign_group_limit: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Ye = t.extra_data) == null ||
                            (Ye =
                              Ye.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                            ? void 0
                            : Ye.ios_14_plus_campaign_group_limit,
                          "extra_data.multi_ad_account_over_skan_campaign_limits_info.ios_14_plus_campaign_group_limit",
                          i.id,
                        ),
                        num_active_campaigns_other_account: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Je = t.extra_data) == null ||
                            (Je =
                              Je.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                            ? void 0
                            : Je.num_active_campaigns_other_account,
                          "extra_data.multi_ad_account_over_skan_campaign_limits_info.num_active_campaigns_other_account",
                          i.id,
                        ),
                        num_active_campaigns_this_account: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Ze = t.extra_data) == null ||
                            (Ze =
                              Ze.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                            ? void 0
                            : Ze.num_active_campaigns_this_account,
                          "extra_data.multi_ad_account_over_skan_campaign_limits_info.num_active_campaigns_this_account",
                          i.id,
                        ),
                        num_cooldown_campaigns_other_account: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (et = t.extra_data) == null ||
                            (et =
                              et.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                            ? void 0
                            : et.num_cooldown_campaigns_other_account,
                          "extra_data.multi_ad_account_over_skan_campaign_limits_info.num_cooldown_campaigns_other_account",
                          i.id,
                        ),
                        num_cooldown_campaigns_this_account: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (tt = t.extra_data) == null ||
                            (tt =
                              tt.multi_ad_account_over_skan_campaign_limits_info) ==
                              null
                            ? void 0
                            : tt.num_cooldown_campaigns_this_account,
                          "extra_data.multi_ad_account_over_skan_campaign_limits_info.num_cooldown_campaigns_this_account",
                          i.id,
                        ),
                        skan_cool_down_time_hour: void 0,
                      }
                    : void 0,
                omnichannel_learning_limited_info:
                  ((nt = t.extra_data) == null
                    ? void 0
                    : nt.omnichannel_learning_limited_info) != null
                    ? {
                        adgroup_count:
                          (rt =
                            (ot = t.extra_data) == null ||
                            (ot = ot.omnichannel_learning_limited_info) == null
                              ? void 0
                              : ot.adgroup_count) != null
                            ? rt
                            : 0,
                        adgroups_with_tracking_issue:
                          (at = o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (it = t.extra_data) == null ||
                              (it = it.omnichannel_learning_limited_info) ==
                                null
                              ? void 0
                              : it.adgroups_with_tracking_issue,
                          )) != null
                            ? at
                            : [],
                        campaign_count:
                          (lt =
                            (st = t.extra_data) == null ||
                            (st = st.omnichannel_learning_limited_info) == null
                              ? void 0
                              : st.campaign_count) != null
                            ? lt
                            : 0,
                        campaigns_with_event_volume_drop:
                          (ut = o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (ct = t.extra_data) == null ||
                              (ct = ct.omnichannel_learning_limited_info) ==
                                null
                              ? void 0
                              : ct.campaigns_with_event_volume_drop,
                          )) != null
                            ? ut
                            : [],
                        campaigns_with_purchase_event_coverage:
                          (dt = o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (mt = t.extra_data) == null ||
                              (mt = mt.omnichannel_learning_limited_info) ==
                                null
                              ? void 0
                              : mt.campaigns_with_purchase_event_coverage,
                          )) != null
                            ? dt
                            : [],
                        campaigns_with_purchase_event_volume_drop:
                          (pt = o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (_t = t.extra_data) == null ||
                              (_t = _t.omnichannel_learning_limited_info) ==
                                null
                              ? void 0
                              : _t.campaigns_with_purchase_event_volume_drop,
                          )) != null
                            ? pt
                            : [],
                        campaigns_with_purchase_value_negative_or_zero:
                          (ft = o(
                            "TypeCoercionUtils",
                          ).coerceEmptyArrayToUndefined(
                            (gt = t.extra_data) == null ||
                              (gt = gt.omnichannel_learning_limited_info) ==
                                null
                              ? void 0
                              : gt.campaigns_with_purchase_value_negative_or_zero,
                          )) != null
                            ? ft
                            : [],
                      }
                    : void 0,
                optimal_audience_size:
                  (ht = t.extra_data) == null
                    ? void 0
                    : ht.optimal_audience_size,
                partial_active_info:
                  ((yt = t.extra_data) == null
                    ? void 0
                    : yt.partial_active_info) != null
                    ? {
                        primary_adgroup_id:
                          (Ct = o(
                            "TypeCoercionUtils",
                          ).coerceMaybeStringToNumber(
                            (bt = t.extra_data) == null ||
                              (bt = bt.partial_active_info) == null ||
                              (bt = bt.primary_adgroup) == null
                              ? void 0
                              : bt.id,
                          )) != null
                            ? Ct
                            : void 0,
                        rejected_headline_count: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (vt = t.extra_data) == null ||
                            (vt = vt.partial_active_info) == null
                            ? void 0
                            : vt.rejected_headline_count,
                          "extra_data.partial_active_info.rejected_headline_count",
                          i.id,
                        ),
                        rejected_media_count: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (St = t.extra_data) == null ||
                            (St = St.partial_active_info) == null
                            ? void 0
                            : St.rejected_media_count,
                          "extra_data.partial_active_info.rejected_media_count",
                          i.id,
                        ),
                        rejected_primary_text_count: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Rt = t.extra_data) == null ||
                            (Rt = Rt.partial_active_info) == null
                            ? void 0
                            : Rt.rejected_primary_text_count,
                          "extra_data.partial_active_info.rejected_primary_text_count",
                          i.id,
                        ),
                      }
                    : void 0,
                pending_review_status_info: p(
                  (Lt = t.extra_data) == null
                    ? void 0
                    : Lt.pending_review_status_info,
                ),
                recommended_budget:
                  (Et = t.extra_data) == null ? void 0 : Et.recommended_budget,
                regional_regulated_categories:
                  (kt =
                    (It = t.extra_data) == null ||
                    (It = It.regional_regulated_categories) == null
                      ? void 0
                      : It.map(function (e) {
                          return o("TypeCoercionUtils").coerceNonMaybeValue(
                            r("getJSEnumSafe")(
                              r("AdproRegionalRegulatedCategory"),
                              e,
                            ),
                            "extra_data.regional_regulated_categories[].category",
                            i.id,
                          );
                        })) != null
                    ? kt
                    : [],
                ro_mae_ineligible_scenario:
                  (Tt = t.extra_data) != null &&
                  (Tt = Tt.ro_mae_ineligible_scenario) != null &&
                  Tt.ro_mae_ineligible_scenario
                    ? {
                        catalog_id: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (Dt = t.extra_data) == null ||
                            (Dt = Dt.ro_mae_ineligible_scenario) == null
                            ? void 0
                            : Dt.catalog_id,
                        ),
                        da_oe_ineligible_scenario:
                          (xt = r("getJSEnumSafe")(
                            r("AdsAemMaeDAOEIneligibleScenario"),
                            ($t = t.extra_data) == null ||
                              ($t = $t.ro_mae_ineligible_scenario) == null
                              ? void 0
                              : $t.da_oe_ineligible_scenario,
                          )) != null
                            ? xt
                            : void 0,
                        ro_mae_ineligible_scenario:
                          (Pt = r("getJSEnumSafe")(
                            r("AdsAemMaeRoMaeIneligibleScenario"),
                            (Nt = t.extra_data) == null ||
                              (Nt = Nt.ro_mae_ineligible_scenario) == null
                              ? void 0
                              : Nt.ro_mae_ineligible_scenario,
                          )) != null
                            ? Pt
                            : void 0,
                        universal_link: o(
                          "TypeCoercionUtils",
                        ).coerceEmptyStringToUndefined(
                          (Mt = t.extra_data) == null ||
                            (Mt = Mt.ro_mae_ineligible_scenario) == null
                            ? void 0
                            : Mt.universal_link,
                        ),
                      }
                    : void 0,
                self_report_in_review_info:
                  ((wt = t.extra_data) == null
                    ? void 0
                    : wt.self_report_in_review_info) != null
                    ? {
                        report_creation_time: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (At = t.extra_data) == null ||
                            (At = At.self_report_in_review_info) == null
                            ? void 0
                            : At.report_creation_time,
                          "extra_data.self_report_in_review_info.report_creation_time",
                          i.id,
                        ),
                        report_id: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (Ft = t.extra_data) == null ||
                            (Ft = Ft.self_report_in_review_info) == null
                            ? void 0
                            : Ft.report_id,
                          "extra_data.self_report_in_review_info.report_id",
                          i.id,
                        ),
                      }
                    : void 0,
                shop_ads_disconnected_identity_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Ot = t.extra_data) == null ||
                    (Ot = Ot.shop_ads_disconnected_identity_info) == null
                    ? void 0
                    : Ot.map(function (e) {
                        return {
                          ad_object_id: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.ad_object_id,
                            "extra_data.shop_ads_disconnected_identity_info[].info.ad_object_id",
                            i.id,
                          ),
                        };
                      }),
                ),
                shop_ads_invalid_product_info: o(
                  "TypeCoercionUtils",
                ).coerceEmptyArrayToUndefined(
                  (Bt = t.extra_data) == null ||
                    (Bt = Bt.shop_ads_invalid_product_info) == null
                    ? void 0
                    : Bt.map(function (e) {
                        return {
                          ad_object_id: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.ad_object_id,
                            "extra_data.shop_ads_invalid_product_info[].ad_object_id",
                            i.id,
                          ),
                          invalid_reason: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            String(e.invalid_reason),
                            "extra_data.shop_ads_invalid_product_info[].invalid_reason",
                            i.id,
                          ),
                          product_name: o(
                            "TypeCoercionUtils",
                          ).coerceNonMaybeValue(
                            e.product_name,
                            "extra_data.shop_ads_invalid_product_info[].product_name",
                            i.id,
                          ),
                        };
                      }),
                ),
                shopify_app_installation_uri:
                  (Wt = t.extra_data) == null
                    ? void 0
                    : Wt.shopify_app_installation_uri,
                signal_diagnostic_issue_info:
                  ((qt = t.extra_data) == null
                    ? void 0
                    : qt.signal_diagnostic_issue_info) != null
                    ? {
                        data_source_id: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          (Ut = t.extra_data) == null ||
                            (Ut = Ut.signal_diagnostic_issue_info) == null
                            ? void 0
                            : Ut.data_source_id,
                          "extra_data.signal_diagnostic_issue_info.data_source_id",
                          i.id,
                        ),
                        data_source_type: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          o("SignalsDataSourcesEnumUtils.facebook").toJSEnum(
                            (Vt = t.extra_data) == null ||
                              (Vt = Vt.signal_diagnostic_issue_info) == null
                              ? void 0
                              : Vt.data_source_type,
                          ),
                          "extra_data.signal_diagnostic_issue_info.data_source_type",
                          i.id,
                        ),
                        diagnostic_type: o(
                          "TypeCoercionUtils",
                        ).coerceNonMaybeValue(
                          o(
                            "SignalsDiagnosticEventEnumUtils.facebook",
                          ).toJSEnum(
                            (Ht = t.extra_data) == null ||
                              (Ht = Ht.signal_diagnostic_issue_info) == null
                              ? void 0
                              : Ht.diagnostic_type,
                          ),
                          "extra_data.signal_diagnostic_issue_info.diagnostic_type",
                          i.id,
                        ),
                        event_name: o("TypeCoercionUtils").coerceNonMaybeValue(
                          (Gt = t.extra_data) == null ||
                            (Gt = Gt.signal_diagnostic_issue_info) == null
                            ? void 0
                            : Gt.event_name,
                          "extra_data.signal_diagnostic_issue_info.event_name",
                          i.id,
                        ),
                        traffic_anomaly_drop_percentage:
                          (zt =
                            (jt = t.extra_data) == null ||
                            (jt = jt.signal_diagnostic_issue_info) == null
                              ? void 0
                              : jt.traffic_anomaly_drop_percentage) != null
                            ? zt
                            : void 0,
                        traffic_anomaly_drop_timestamp:
                          (Kt =
                            (Qt = t.extra_data) == null ||
                            (Qt = Qt.signal_diagnostic_issue_info) == null
                              ? void 0
                              : Qt.traffic_anomaly_drop_timestamp) != null
                            ? Kt
                            : void 0,
                      }
                    : void 0,
                signals_data_restriction_info:
                  ((Xt = t.extra_data) == null
                    ? void 0
                    : Xt.signals_data_restriction_info) != null
                    ? {
                        restricted_entities:
                          (Yt = t.extra_data) == null ||
                          (Yt = Yt.signals_data_restriction_info) == null
                            ? void 0
                            : Yt.restricted_entities,
                      }
                    : void 0,
                signals_event_data_restriction_info: f(
                  (Jt = t.extra_data) == null
                    ? void 0
                    : Jt.signals_event_data_restriction_info,
                ),
                signals_mandatory_self_categorization_info:
                  ((Zt = t.extra_data) == null
                    ? void 0
                    : Zt.signals_mandatory_self_categorization_info) != null
                    ? {
                        dataset_id:
                          t.extra_data
                            .signals_mandatory_self_categorization_info
                            .dataset_id,
                        dataset_name:
                          t.extra_data
                            .signals_mandatory_self_categorization_info
                            .dataset_name,
                        deadline_time:
                          t.extra_data
                            .signals_mandatory_self_categorization_info
                            .deadline_time,
                        has_msc_added_restrictions:
                          t.extra_data
                            .signals_mandatory_self_categorization_info
                            .has_msc_added_restrictions,
                        state: e(
                          t.extra_data
                            .signals_mandatory_self_categorization_info.state,
                        ),
                      }
                    : void 0,
                singapore_universal_beneficiary_entity_status: r(
                  "getJSEnumSafe",
                )(
                  r("BusinessVerificationStatus"),
                  (en = t.extra_data) == null
                    ? void 0
                    : en.singapore_universal_beneficiary_entity_status,
                ),
                singapore_universal_payer_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (tn = t.extra_data) == null
                    ? void 0
                    : tn.singapore_universal_payer_entity_status,
                ),
                skan_readiness_status: r("getJSEnumSafe")(
                  r("SKANReadinessStatus"),
                  (nn = t.extra_data) == null
                    ? void 0
                    : nn.skan_readiness_status,
                ),
                taiwan_finserv_beneficiary_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (rn = t.extra_data) == null
                    ? void 0
                    : rn.taiwan_finserv_beneficiary_entity_status,
                ),
                taiwan_finserv_payer_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (on = t.extra_data) == null
                    ? void 0
                    : on.taiwan_finserv_payer_entity_status,
                ),
                time_until_event_cooldown:
                  (an = t.extra_data) == null
                    ? void 0
                    : an.time_until_event_cooldown,
                time_until_ios_fourteen_campaign_cooldown:
                  (ln = t.extra_data) == null
                    ? void 0
                    : ln.time_until_ios_14_campaign_cooldown,
                unavailable_event_info: m(
                  (sn = t.extra_data) == null
                    ? void 0
                    : sn.unavailable_event_info,
                ),
                universal_beneficiary_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (un = t.extra_data) == null
                    ? void 0
                    : un.universal_beneficiary_entity_status,
                ),
                universal_payer_entity_status: r("getJSEnumSafe")(
                  r("BusinessVerificationStatus"),
                  (cn = t.extra_data) == null
                    ? void 0
                    : cn.universal_payer_entity_status,
                ),
                validation_error: void 0,
                web_only_deprecation_adgroup_ids:
                  (dn =
                    (mn = t.extra_data) == null
                      ? void 0
                      : mn.web_only_deprecation_adgroup_ids) != null
                    ? dn
                    : void 0,
                whatsapp_business_account_appeal_status:
                  (pn =
                    (_n = t.extra_data) == null
                      ? void 0
                      : _n.whatsapp_business_account_appeal_status) != null
                    ? pn
                    : void 0,
                whatsapp_business_account_id:
                  (fn =
                    (gn = t.extra_data) == null
                      ? void 0
                      : gn.whatsapp_business_account_id) != null
                    ? fn
                    : void 0,
                whatsapp_business_account_name:
                  (hn =
                    (yn = t.extra_data) == null
                      ? void 0
                      : yn.whatsapp_business_account_name) != null
                    ? hn
                    : void 0,
                whatsapp_business_account_restriction_end_date:
                  (Cn =
                    (bn = t.extra_data) == null
                      ? void 0
                      : bn.whatsapp_business_account_restriction_end_date) !=
                  null
                    ? Cn
                    : void 0,
                whatsapp_onboarding_request_business_name:
                  (vn =
                    (Sn = t.extra_data) == null
                      ? void 0
                      : Sn.whatsapp_onboarding_request_business_name) != null
                    ? vn
                    : void 0,
                whatsapp_onboarding_request_creation_time:
                  (Rn =
                    (Ln = t.extra_data) == null
                      ? void 0
                      : Ln.whatsapp_onboarding_request_creation_time) != null
                    ? Rn
                    : void 0,
                whatsapp_onboarding_request_expiration_time:
                  (En =
                    (kn = t.extra_data) == null
                      ? void 0
                      : kn.whatsapp_onboarding_request_expiration_time) != null
                    ? En
                    : void 0,
                whatsapp_onboarding_requestor_name:
                  (In =
                    (Tn = t.extra_data) == null
                      ? void 0
                      : Tn.whatsapp_onboarding_requestor_name) != null
                    ? In
                    : void 0,
                whatsapp_phone_number:
                  (Dn =
                    (xn = t.extra_data) == null
                      ? void 0
                      : xn.whatsapp_phone_number) != null
                    ? Dn
                    : void 0,
                whatsapp_pn_fix_block_reason:
                  ($n =
                    (Pn = t.extra_data) == null
                      ? void 0
                      : Pn.whatsapp_pn_fix_block_reason) != null
                    ? $n
                    : void 0,
                whatsapp_template_id:
                  (Nn =
                    (Mn = t.extra_data) == null
                      ? void 0
                      : Mn.whatsapp_template_id) != null
                    ? Nn
                    : void 0,
                whatsapp_template_rejection_reason:
                  (wn = r("getJSEnumSafe")(
                    r("WhatsAppBusinessHSMRejectionReason"),
                    (An = t.extra_data) == null
                      ? void 0
                      : An.whatsapp_template_rejection_reason,
                  )) != null
                    ? wn
                    : void 0,
                whatsapp_template_status:
                  (Fn = r("getJSEnumSafe")(
                    r("WhatsAppBusinessHSMStatus"),
                    (On = t.extra_data) == null
                      ? void 0
                      : On.whatsapp_template_status,
                  )) != null
                    ? Fn
                    : void 0,
                whatsapp_template_top_block_reason:
                  (Bn =
                    (Wn = t.extra_data) == null
                      ? void 0
                      : Wn.whatsapp_template_top_block_reason) != null
                    ? Bn
                    : void 0,
                youth_age_cutoff:
                  (qn =
                    (Un = t.extra_data) == null
                      ? void 0
                      : Un.youth_age_cutoff) != null
                    ? qn
                    : void 0,
              })
            : void 0,
        status: o("TypeCoercionUtils").coerceNonMaybeValue(
          r("getJSEnumSafe")(r("AdsManagerDeliveryStatus"), t.status),
          "data.status",
          i.id,
        ),
        substatuses: t.substatuses.map(function (e) {
          return o("TypeCoercionUtils").coerceNonMaybeValue(
            r("getJSEnumSafe")(r("AdsManagerDeliverySubstatus"), e.id),
            "substatus.id",
            i.id,
          );
        }),
      };
    }
    l.coerceGraphQLSpecToGraphAPI = g;
  },
  98,
);
