__d(
  "AdsCFOptimizationStoreUtils",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsCFAppDestinationDataStoreSelectors",
    "AdsCFCampaignUtils",
    "AdsCreationCampaignGroupSetPromotedObjectDataActionFlux",
    "AdsCreationSelectExistingCampaignGroupDataActionFlux",
    "AdsDataAtom",
    "AdsPECreationObjectiveChangeDataActionFlux",
    "AdsPromotedObjectTypes",
    "AdsSelectorUtils",
    "AdsUEditorCampaignGroupSomeOptInIncrementalConversionOptimizationSelector",
    "AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetOfflineFromPageSetPromotedObjectTypeDataActionFlux",
    "AdsUEditorPromotedObjectSetWebsiteOptimizationFieldsDataActionFlux",
    "ProductSetDataProvider",
    "adsCFCampaignGroupRecordSelector",
    "adsCFGetAccountAPIState_HACK",
    "adsUEditorInjectCFCampaignGroupContext",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = r("ProductSetDataProvider").toFluxStore();
    function c(t, n, a) {
      (s || (s = r("AdsDataAtom"))).waitFor(
        (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
          r("adsCFCampaignGroupRecordSelector"),
        ]),
      );
      var i = r("adsCFGetAccountAPIState_HACK")(),
        l = r("adsCFCampaignGroupRecordSelector")();
      return { account: i, campaignGroup: l, hasBackingApplication: n };
    }
    function d(t, n) {
      var a = null;
      if (
        (t.type ===
          o("AdsCreationCampaignGroupSetPromotedObjectDataActionFlux")
            .actionType &&
          t.promotedObject &&
          (a = t.promotedObject.product_catalog_id),
        t.type ===
          o("AdsCreationSelectExistingCampaignGroupDataActionFlux").actionType)
      ) {
        var i;
        a =
          (i = t.partialCampaignGroup) == null ||
          (i = i.promoted_object) == null
            ? void 0
            : i.product_catalog_id;
      }
      var l =
          t.type ===
            o(
              "AdsUEditorPromotedObjectSetWebsiteOptimizationFieldsDataActionFlux",
            ).actionType &&
          (t.websiteOptimizationObject.pixel_id !== void 0 ||
            t.websiteOptimizationObject.custom_conversion_id !== void 0),
        d =
          t.type ===
            o("AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux")
              .actionType ||
          t.type ===
            o(
              "AdsUEditorCampaignSetOfflineFromPageSetPromotedObjectTypeDataActionFlux",
            ).actionType,
        m = null,
        p = null;
      (t.type ===
        o("AdsUEditorPromotedObjectSetWebsiteOptimizationFieldsDataActionFlux")
          .actionType &&
        t.websiteOptimizationObject &&
        ((m = r("AdsPromotedObjectTypes").PIXEL),
        (p = t.websiteOptimizationObject.custom_event_type)),
        t.type ===
          o("AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux")
            .actionType && (m = r("AdsPromotedObjectTypes").PIXEL));
      var _ = r("adsCFCampaignGroupRecordSelector")(),
        f = t.objectStoreURL,
        g,
        h,
        y,
        C,
        b = !1,
        v = null;
      if (
        o("AdsCFCampaignUtils").shouldRegenerateCampaignOptimizationGoal(t.type)
      ) {
        ((b = r("adsUEditorInjectCFCampaignGroupContext")(
          r(
            "AdsUEditorCampaignGroupSomeOptInIncrementalConversionOptimizationSelector",
          ),
        )()),
          (C = !!t.appID),
          (y = !!t.advertisableAppEvents && t.advertisableAppEvents.length > 0),
          (h = t.appInstallsTracked),
          (s || (s = r("AdsDataAtom"))).waitFor(
            [].concat(
              (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                o("AdsCFAppDestinationDataStoreSelectors").getByCampaign,
              ]),
              [u.getDispatchToken()],
            ),
          ),
          (g =
            t.appID &&
            o("AdsCFAppDestinationDataStoreSelectors")
              .getByCampaign({ campaign: n })
              .getValue()),
          (a = o(
            "AdsAPICampaignGroupRecordUtils",
          ).getPromotedObjectProductCatalogID(_)));
        var S = t.defaultProductSet,
          R = t.productSetID ? u.getState().get(t.productSetID) : null;
        v = (R && R.getValue()) || S;
      } else {
        var L;
        ((C = !!((L = n.promoted_object) != null && L.application_id)),
          (y =
            !!t.advertisableAppEvents && t.advertisableAppEvents.length > 0));
      }
      var E = t.optimizationGoal;
      return (
        t.type === r("AdsPECreationObjectiveChangeDataActionFlux").actionType &&
          (E = t.prefilledOptimizationGoal),
        babelHelpers.extends(
          {},
          c(
            n,
            C,
            o("AdsCFCampaignUtils").shouldRegenerateCampaignOptimizationGoal(
              t.type,
            ),
          ),
          {
            appData: g,
            appInstallsTracked: h,
            appURL: f,
            hasAdvertisableAppEvents: y,
            hasConversionPixelSelected: l,
            haveIncrementalConversionOptimization: b,
            hasOfflineConversionSelected: d,
            prefilledOptimizationGoal: E,
            pixelConversionEvent: p,
            productCatalogID: a,
            productSet: v,
            promotedObjectType: m,
          },
        )
      );
    }
    l.getOptimizationGoalParam = d;
  },
  98,
);
