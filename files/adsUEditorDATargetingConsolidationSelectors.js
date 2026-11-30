__d(
  "adsUEditorDATargetingConsolidationSelectors",
  [
    "AdsAPICampaignRecord",
    "AdsAPICampaignTargetingConsolidation",
    "AdsBulkValueUtils",
    "AdsDynamicTargetingCategories",
    "AdsDynamicTargetingTypes",
    "AdsPECampaignLiveSelectors",
    "AdsUEditorCampaignGroupAndCampaignGetTargetingTypeUtil",
    "AdsUEditorSelectors",
    "AdsUEditorUniformProductCatalogVerticalSelectors",
    "CatalogVertical",
    "DATargetingConsolidationUtils",
    "ProductSetDataProvider",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsProductAudienceSpecsGetTargetingCategory",
    "adsUEditorDATargetingConsolidationSelectorsUtils",
    "adsUEditorIsNewDraftCampaignSelector",
    "adsUEditorSelectedCampaignIDsSelector",
    "gkx",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
      [
        o("AdsUEditorUniformProductCatalogVerticalSelectors")
          .adsUEditorCampaignUniformProductCatalogVerticalSelector,
        r("adsUEditorIsNewDraftCampaignSelector"),
        r("adsGetUniformValueSelector")(
          o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
            return e.campaign_targeting_consolidation;
          }),
        ),
        r("adsUEditorSelectedCampaignIDsSelector"),
        o("AdsPECampaignLiveSelectors").getRecordSelector,
        r("ProductSetDataProvider").toFluxSelector(),
      ],
      function (t, n, a, i, l, u) {
        if (!c(i, t)) return null;
        var e = i.map(function (e) {
            var t,
              n = o("AdsPECampaignLiveSelectors")
                .getByFieldsSelector()(e, { targeting: null })
                .getValue();
            return (t = n == null ? void 0 : n.targeting) != null ? t : {};
          }),
          d = i.map(function (e) {
            var t = l(e).getValue();
            return t == null ? new (r("AdsAPICampaignRecord"))() : t;
          }),
          m = o("AdsBulkValueUtils").aggregate(
            d.map(function (e) {
              return (e == null ? void 0 : e.targeting) == null
                ? null
                : r("AdsUEditorCampaignGroupAndCampaignGetTargetingTypeUtil")(
                    r("immutable").Map(),
                    e,
                    u,
                  );
            }),
          ),
          p = o("AdsBulkValueUtils").getUniformValue(m);
        return s(i, t, e, n, a, p);
      },
      {
        name: i.id + ".adsUEditorDATargetingConsolidationCampaignTypeSelector",
      },
    );
    function s(e, t, n, a, i, l) {
      if (!c(e, t)) return null;
      if (a || i === r("AdsAPICampaignTargetingConsolidation").PHASE_1)
        return o("DATargetingConsolidationUtils")
          .DATargetingConsolidationCampaignType.NEW_CAMPAIGN;
      var s = n.some(function (e) {
          return o(
            "DATargetingConsolidationUtils",
          ).hasProductAudienceInTargeting(e);
        }),
        u = n.some(function (e) {
          return o(
            "DATargetingConsolidationUtils",
          ).hasExcludedProductAudienceInTargeting(e);
        }),
        d = n.some(function (e) {
          return o(
            "DATargetingConsolidationUtils",
          ).hasProspectingDynamicAudienceInTargeting(e);
        }),
        m = n.some(function (e) {
          return o(
            "DATargetingConsolidationUtils",
          ).hasRetargetingDynamicAudienceInTargeting(e);
        });
      if (d)
        return o("DATargetingConsolidationUtils")
          .DATargetingConsolidationCampaignType
          .EDITING_DISABLE_ELIGIBLE_PROSPECTNG_EXCLUDE_PURCHASED_CAMPAIGN;
      if (m)
        return o("DATargetingConsolidationUtils")
          .DATargetingConsolidationCampaignType
          .EDITING_DISABLE_ELIGIBLE_RETARGETING_CAMPAIGN;
      if (!s && !u)
        return o("DATargetingConsolidationUtils")
          .DATargetingConsolidationCampaignType.HOT_SWAP_ELIGIBLE_CAMPAIGN;
      if (l == null) return null;
      var p = r("adsProductAudienceSpecsGetTargetingCategory")(l);
      return p === r("AdsDynamicTargetingCategories").PROSPECTING
        ? l === r("AdsDynamicTargetingTypes").EXCLUDE_PURCHASED
          ? o("DATargetingConsolidationUtils")
              .DATargetingConsolidationCampaignType
              .EDITING_DISABLE_ELIGIBLE_PROSPECTNG_EXCLUDE_PURCHASED_CAMPAIGN
          : l === r("AdsDynamicTargetingTypes").EXCLUDE_CUSTOM
            ? o("DATargetingConsolidationUtils")
                .DATargetingConsolidationCampaignType
                .EDITING_DISABLE_ELIGIBLE_PROSPECTNG_EXCLUDE_CUSTOM_CAMPAIGN
            : null
        : o("DATargetingConsolidationUtils")
            .DATargetingConsolidationCampaignType
            .EDITING_DISABLE_ELIGIBLE_RETARGETING_CAMPAIGN;
    }
    var u = r("adsCreateSelector")(
      [
        e,
        o("AdsUEditorUniformProductCatalogVerticalSelectors")
          .adsUEditorCampaignUniformProductCatalogVerticalSelector,
        r("adsUEditorSelectedCampaignIDsSelector"),
        o("AdsPECampaignLiveSelectors").getRecordSelector,
        r("ProductSetDataProvider").toFluxSelector(),
      ],
      function (t, n, a, i, l) {
        if (
          !o(
            "DATargetingConsolidationUtils",
          ).accountHasAccessToDATargetingConsolidation(
            r("AdsAPICampaignTargetingConsolidation").PHASE_3,
          ) ||
          !c(a, n)
        )
          return !1;
        if (a.length === 1)
          return o(
            "DATargetingConsolidationUtils",
          ).getShouldDisableDATargetingOldUI(t);
        var e = a.map(function (e) {
            var t = i(e).getValue();
            return t == null ? new (r("AdsAPICampaignRecord"))() : t;
          }),
          s = e.map(function (e) {
            return (e == null ? void 0 : e.targeting) == null
              ? null
              : r("AdsUEditorCampaignGroupAndCampaignGetTargetingTypeUtil")(
                  r("immutable").Map(),
                  e,
                  l,
                );
          });
        return !(
          s.includes(r("AdsDynamicTargetingTypes").NO_EXCLUSION) ||
          s.includes(null)
        );
      },
      { name: i.id + ".adsUEditorShouldDisableDATargetingOldUISelector" },
    );
    function c(e, t) {
      return !(
        e == null ||
        e.length < 1 ||
        (t !== r("CatalogVertical").COMMERCE && !r("gkx")("9389"))
      );
    }
    var d = r("adsCreateSelector")(
      [e],
      function (t) {
        return o(
          "adsUEditorDATargetingConsolidationSelectorsUtils",
        ).daTargetingConsolidationDisabledTooltip(t);
      },
      { name: i.id + ".daTargetingConsolidationDisabledTooltipSelector" },
    );
    ((l.adsUEditorDATargetingConsolidationCampaignTypeSelector = e),
      (l.dATargetingConsolidationCampaignTypeLogic = s),
      (l.adsUEditorShouldDisableDATargetingOldUISelector = u),
      (l.daTargetingConsolidationDisabledTooltipSelector = d));
  },
  98,
);
