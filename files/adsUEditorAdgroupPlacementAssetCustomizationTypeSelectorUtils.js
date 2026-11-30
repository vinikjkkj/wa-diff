__d(
  "adsUEditorAdgroupPlacementAssetCustomizationTypeSelectorUtils",
  [
    "AdsAPIOptimizationGoals",
    "AdsCreativeFlexAssetUtils",
    "AdsODAXUtils",
    "AdsPlacementAssetEligibilityUtils",
    "AdsPlacementEligibilityInfoUtils",
    "PlacementAssetCustomizationTypes",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a) {
      var i,
        l = n.map(function (n) {
          var i,
            l,
            s,
            u,
            c = n.adgroup,
            d = n.campaign,
            m = n.campaignGroup,
            p = o("AdsCreativeFlexAssetUtils").hasMultiMediaAssetsOfSource(
              c,
              "multi_media",
            ),
            _ =
              (c == null ||
              (i = c.creative) == null ||
              (i = i.creative_sourcing_spec) == null
                ? void 0
                : i.associated_product_set_id) != null;
          if (p || (a && _))
            return o("PlacementAssetCustomizationTypes").PAC_PHASE_3;
          var f = m.buying_type,
            g = m.objective,
            h = (l = d.promoted_object) == null ? void 0 : l.object_store_url,
            y = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromCampaignSpec(
              d,
              f,
              e == null ? void 0 : e.capabilities,
              g,
              t,
              h,
              void 0,
              !1,
              e,
              m.buy_with_integration_partner,
              m.buy_with_prime_type,
              m.smart_promotion_type,
              (s = m.special_ad_categories) == null ? void 0 : s.toArray(),
              m.is_opted_into_experiments,
              m.campaign_group_creation_source,
              void 0,
              void 0,
              void 0,
              void 0,
              (u = m.special_ad_category_country) == null
                ? void 0
                : u.toArray(),
            ),
            C = o("AdsODAXUtils").maybeTranslateObjective(
              g,
              y.promotedObjectType,
              y.optimizationGoal == null
                ? null
                : r("AdsAPIOptimizationGoals")[y.optimizationGoal],
            );
          return o(
            "AdsPlacementAssetEligibilityUtils",
          ).isEligibleForPlacementAssetCustomizationPhase2(
            d,
            c,
            babelHelpers.extends({}, y, { objective: C }),
          )
            ? o("PlacementAssetCustomizationTypes").PAC_PHASE_2
            : o(
                  "AdsPlacementAssetEligibilityUtils",
                ).isEligibleForPlacementAssetCustomizationPhase1(
                  d,
                  c,
                  babelHelpers.extends({}, y, { objective: C }),
                )
              ? o("PlacementAssetCustomizationTypes").PAC_PHASE_1
              : o("PlacementAssetCustomizationTypes").PAC_NOT_SUPPORTED;
        }),
        s = new Set(l);
      return s.has(o("PlacementAssetCustomizationTypes").PAC_NOT_SUPPORTED) ||
        s.size > 1
        ? o("PlacementAssetCustomizationTypes").PAC_NOT_SUPPORTED
        : (i = r("first")(s)) != null
          ? i
          : o("PlacementAssetCustomizationTypes").PAC_PHASE_2;
    }
    l.adsUEditorAdgroupPlacementAssetCustomizationType = e;
  },
  98,
);
