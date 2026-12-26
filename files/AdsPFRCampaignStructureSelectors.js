__d(
  "AdsPFRCampaignStructureSelectors",
  [
    "AdsCampaignStructureSelectors",
    "AdsCrepePerformanceUtils",
    "AdsEditorCampaignStructureStore",
    "AdsPERouterHelper",
    "AdsPFRCampaignStructureSelectorsUtils",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "campaignStructureTreeDynamicSelector",
    "isAdsSimpleCreateSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [],
      u = r("adsCreateStoreSelector")(
        [r("AdsEditorCampaignStructureStore")].concat(
          (e = o(
            "AdsCampaignStructureSelectors",
          )).parentCampaignGroupIDsSelector.campaign.getStores("campaign"),
          e.parentCampaignGroupIDsSelector.ad_set.getStores("ad_set"),
          e.parentCampaignGroupIDsSelector.ad.getStores("ad_set"),
        ),
        function () {
          return c(r("AdsEditorCampaignStructureStore"));
        },
        { name: i.id + ".campaignStructurePFRCampaignGroupIDsSelector" },
      ),
      c = function (t) {
        var e = t.getState().campaignGroupIDs.toArray(),
          n = t.getState().selectedIDs;
        if (
          n.length !== 0 &&
          !o("AdsCrepePerformanceUtils").isCreationPackage()
        ) {
          var a = t.getState().currentLevel,
            i;
          switch (a) {
            case "campaign":
              i = o(
                "AdsCampaignStructureSelectors",
              ).parentCampaignGroupIDsSelector.campaign("campaign");
              break;
            case "ad_set":
              i = o(
                "AdsCampaignStructureSelectors",
              ).parentCampaignGroupIDsSelector.ad_set("campaign");
              break;
            case "ad":
              i = o(
                "AdsCampaignStructureSelectors",
              ).parentCampaignGroupIDsSelector.ad("campaign");
              break;
            default:
              return s;
          }
          return i.hasValue() ? i.getValueEnforcing() : s;
        }
        if (e.length === 0 && r("isAdsSimpleCreateSurface")()) {
          var l, u;
          return (l =
            (u = r("AdsPERouterHelper")
              .getRouter()
              .getParams().selected_campaign_ids) == null
              ? void 0
              : u.toArray()) != null
            ? l
            : s;
        }
        return e;
      },
      d = r("adsCreateSelector")(
        [u, r("campaignStructureTreeDynamicSelector")],
        function (t, n) {
          return o(
            "AdsPFRCampaignStructureSelectorsUtils",
          ).getCampaignStructurePFRTree(t, n);
        },
        { name: i.id + ".getCampaignStructurePFRTreeSelector" },
      ),
      m = r("adsCreateSelector")(
        [e.adsDraftFragmentGroupsSelector, u, d],
        function (t, n, r) {
          return o(
            "AdsCampaignStructureSelectors",
          ).getFlatTreeItemsFastLoadSelectorLogic(t, n, [r]);
        },
        { name: i.id },
      ),
      p = r("adsCreateSelector")(
        [m],
        function (t) {
          return o(
            "AdsPFRCampaignStructureSelectorsUtils",
          ).getFlatTreeItemsFastPlainPFR(t);
        },
        { name: i.id },
      );
    ((l.campaignStructurePFRCampaignGroupIDsSelector = u),
      (l.getFlatTreeItemsFastPlainPFRSelector = p));
  },
  98,
);
