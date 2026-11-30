__d(
  "adsUEditorCampaignLiveVideoSectionContainerSelector",
  [
    "AdCampaignDestination",
    "AdsBulkValueUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsUEditorCampaignLiveVideoSectionUtils",
    "AdsUEditorSelectors",
    "Timezone",
    "adsCreateSelector",
    "adsCreateStructuredSelector",
    "adsGetUniformValueSelector",
    "adsUEditorAccountIDSelector",
    "adsUEditorAccountSelector",
    "adsUEditorCampaignFragmentIDSelector",
    "adsUEditorSelectedCampaignGroupIDsSelector",
    "adsUEditorSelectedCampaignGroupPlainObjectsSelector",
    "adsUEditorSelectedCampaignIDsSelector",
    "adsUEditorSelectedCampaignPlainObjectsSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = (e = r("adsCreateSelector"))(
        [(s = r("adsUEditorSelectedCampaignGroupPlainObjectsSelector"))],
        function (t) {
          var e;
          return o("AdsBulkValueUtils").getUniformValue(
            o("AdsBulkValueUtils").aggregate(
              (e = t.map(function (e) {
                var t;
                return e == null || (t = e.promoted_object) == null
                  ? void 0
                  : t.live_video_destination;
              })) != null
                ? e
                : [],
            ),
          );
        },
        { name: i.id + ".selectedCampaignGroupL3LVACardDestination" },
      ),
      m = e(
        [(u = r("adsUEditorAccountSelector")), d],
        function (t, n) {
          var e, r;
          return o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldApplyLVAOptimizedSettings(
            t == null || (e = t.live_video_advertiser_details) == null
              ? void 0
              : e.is_lva_toggle_on,
            t == null || (r = t.live_video_advertiser_details) == null
              ? void 0
              : r.should_default_toggle_on_from_model,
            !0,
            n != null,
          );
        },
        { name: i.id + ".selectedCampaignIsLiveVideoToggleOnSelector" },
      ),
      p = e(
        [(c = r("adsUEditorSelectedCampaignPlainObjectsSelector")), s],
        function (t, n) {
          var e = t[0],
            r = n[0];
          return o("AdsUEditorCampaignLiveVideoSectionUtils").isLVACardVisible(
            e,
            r,
          );
        },
        { name: i.id + ".isLVACardVisibleSelector" },
      ),
      _ = e(
        [u, p, d],
        function (t, n, r) {
          var e, a;
          return o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldApplyLVAOptimizedSettings(
            t == null || (e = t.live_video_advertiser_details) == null
              ? void 0
              : e.is_lva_toggle_on,
            t == null || (a = t.live_video_advertiser_details) == null
              ? void 0
              : a.should_default_toggle_on_from_model,
            n,
            r != null,
          );
        },
        { name: i.id + ".shouldApplyLVAOptimizedSettingsSelector" },
      ),
      f = e(
        [c],
        function (t) {
          var e,
            n,
            r = t[0];
          return (e =
            (n = r.live_video_ad_campaign_config) == null
              ? void 0
              : n.live_video_ad_type) != null
            ? e
            : "NONE";
        },
        {
          name:
            i.id + ".adsUEditorLiveVideoAdCampaignConfigAdTypeStateSelector",
        },
      );
    function g(e, t, n, r, a, i) {
      return i
        ? o("AdsCampaignLiveVideoAdsUtils").isSettingOptimizedForLVA(
            o("Timezone").getEnvironmentTimezoneID(),
            e,
            t,
            n,
            !0,
          )
        : r &&
            o("AdsCampaignLiveVideoAdsUtils").isSettingOptimizedForLVA(
              o("Timezone").getEnvironmentTimezoneID(),
              e,
              t,
              n,
              !1,
              a === "SCHEDULED_LIVE",
            );
    }
    var h = e(
        [m, u, d],
        function (t, n, r) {
          var e;
          if (r != null) {
            var o, a;
            return (o =
              (a = n.live_video_advertiser_details) == null
                ? void 0
                : a.lva_default_budget) != null
              ? o
              : 35e3;
          }
          return t
            ? (e = n.live_video_advertiser_details) == null
              ? void 0
              : e.lva_default_budget
            : null;
        },
        { name: i.id + ".liveVideoAdsDefaultBudgetSelector" },
      ),
      y = e(
        [u],
        function (t) {
          var e;
          return (e = t.live_video_advertiser_details) == null
            ? void 0
            : e.lva_default_budget;
        },
        { name: i.id + ".liveVideoAdsDefaultBudgetSelectorWithoutToggle" },
      ),
      C = e(
        [c],
        function (t) {
          var e,
            n = t[0];
          return (
            ((e = n.live_video_ad_campaign_config) == null
              ? void 0
              : e.live_video_ad_type) != null
          );
        },
        {
          name:
            i.id + ".adsUEditorLiveVideoAdCampaignConfigIsToggledStateSelector",
        },
      ),
      b = e(
        [c],
        function (t) {
          var e = t[0];
          return e.created_time != null;
        },
        { name: i.id + ".adsUEditorLiveVideoAdCampaignIsCreatedSelector" },
      ),
      v = e(
        [
          o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
            var t;
            return (t = e.promoted_object) == null ? void 0 : t.page_id;
          }),
        ],
        function (t) {
          return o("AdsBulkValueUtils").getUniformValue(t);
        },
        { name: i.id + ".adsUEditorCampaignPageIdSelector" },
      ),
      S = e(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
              return e.destination_type;
            }),
            r("AdCampaignDestination").UNDEFINED,
          ),
        ],
        function (t) {
          return t;
        },
        { name: i.id + ".adsUEditorLiveVideoAdLiveVideoDestinationSelector" },
      ),
      R = e(
        [s],
        function (t) {
          var e,
            n = t[0];
          return (e = n == null ? void 0 : n.collaborative_ads_partner_info) !=
            null
            ? e
            : null;
        },
        { name: i.id + ".adsUEditorCpasSelectedPartnerSelector" },
      ),
      L = e(
        [s],
        function (t) {
          var e,
            n = t[0];
          return (
            (n == null || (e = n.promoted_object) == null
              ? void 0
              : e.product_catalog_id) != null
          );
        },
        { name: i.id + ".adsUEditorPromoteCatalogSalesIsToggledStateSelector" },
      ),
      E = e(
        [s],
        function (t) {
          var e = t[0];
          return (e == null ? void 0 : e.is_pca_unified) === !0;
        },
        { name: i.id + ".adsUEditorIsPcaUnifiedSelector" },
      ),
      k = r("adsCreateStructuredSelector")(
        {
          accountID: r("adsUEditorAccountIDSelector"),
          fragmentID: r("adsUEditorCampaignFragmentIDSelector"),
          campaignGroupIDs: o("adsUEditorSelectedCampaignGroupIDsSelector")
            .adsUEditorSelectedCampaignGroupIDsSelector,
          campaignIDs: r("adsUEditorSelectedCampaignIDsSelector"),
          isToggleOnFromSpec: C,
          isPcaUnified: E,
          campaignCreated: b,
          campaignDestination: S,
          pageID: v,
          cpasSelectedPartner: R,
          promoteCatalogSales: L,
        },
        i.id + ".adsUEditorCampaignLiveVideoSectionContainerSelector",
      );
    ((l.isLVACardVisibleSelector = p),
      (l.shouldApplyLVAOptimizedSettingsSelector = _),
      (l.adsUEditorLiveVideoAdCampaignConfigAdTypeStateSelector = f),
      (l.shouldShowLVAOptimizedSettingsGuidance = g),
      (l.liveVideoAdsDefaultBudgetSelector = h),
      (l.liveVideoAdsDefaultBudgetSelectorWithoutToggle = y),
      (l.adsUEditorCampaignLiveVideoSectionContainerSelector = k));
  },
  98,
);
