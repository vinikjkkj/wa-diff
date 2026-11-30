__d(
  "AdsUEditorCampaignSelectedPageSelector",
  [
    "AdsBuyingTypes",
    "AdsCampaignRecordAccessors",
    "AdsLoadStateUtils_LEGACY",
    "AdsPageStore",
    "AdsReachFrequencyFlowStore",
    "AdsUEditorSelectors",
    "LoadObject",
    "adsCreateSelector",
    "adsGetUniformValueSelector",
    "adsUEditorSelectedCampaignIDsSelector",
    "first",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("adsGetUniformValueSelector")(
            o("AdsUEditorSelectors").campaign.bulkByAccessor(
              r("AdsCampaignRecordAccessors").promoted_object.page_id.get,
            ),
          ),
          r("AdsPageStore").getSelector,
          r("AdsReachFrequencyFlowStore").getStateSelector,
          r("adsUEditorSelectedCampaignIDsSelector"),
        ],
        function (t, n, a, l) {
          var e = r("first")(l);
          if (e == null) return null;
          var s = a(e),
            u = s.buyingType === r("AdsBuyingTypes").RESERVED;
          if (l.length === 1 && u) {
            var c = s.destinationID,
              d =
                c != null
                  ? o("AdsLoadStateUtils_LEGACY").toLoadObject(n(c))
                  : r("LoadObject").withValue(null, { creatorModuleID: i.id });
            return d.getValue();
          }
          var m =
            t != null
              ? o("AdsLoadStateUtils_LEGACY").toLoadObject(n(t))
              : r("LoadObject").withValue(null, { creatorModuleID: i.id });
          return m.getValue();
        },
        { name: i.id + ".adsUEditorCampaignSelectedPageSelector" },
      ),
      s = e;
    l.default = s;
  },
  98,
);
