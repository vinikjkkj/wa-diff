__d(
  "AdsOutcomeCampaignSelectPixelPromotedObjectTypeReducerPlugin",
  [
    "AdsODAXCampaignReducerUtils",
    "AdsOutcomeCampaignSelectPixelPromotedObjectTypeDataActionFlux",
    "AdsPromotedObjectTypes",
    "AdsSAFRSelectors",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignInstagramSelectors",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectors",
    "adsCreateSelector",
    "adsUEditorAccountSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          o("AdsUEditorCampaignInstagramSelectors")
            .businessInstagramAccountsWithIABP,
        ],
        function (t) {
          var e,
            n,
            r = (e = t.getValue()) == null ? void 0 : e.data;
          return (r == null ? void 0 : r.length) === 1
            ? (n = r[0]) == null
              ? void 0
              : n.iabp_id
            : null;
        },
        { name: i.id + ".singleAccountIABPIDSelector" },
      ),
      s = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {
            account: r("adsUEditorAccountSelector"),
            campaignGroupsMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            defaultIABPID: e,
            eligibilityInformation: o("AdsUEditorCampaignSelectors")
              .eligibilityInformationSelector,
            safrConfig: o("AdsSAFRSelectors").adsSAFRSelector,
          },
          function (e, t, n) {
            return o(
              "AdsODAXCampaignReducerUtils",
            ).adsCampaignSetChannelReducerFn(
              e,
              t,
              babelHelpers.extends({}, n, {
                promotedObjectType: r("AdsPromotedObjectTypes").PIXEL,
              }),
            );
          },
          o("AdsOutcomeCampaignSelectPixelPromotedObjectTypeDataActionFlux")
            .actionType,
        ),
      },
      u = s;
    l.default = u;
  },
  98,
);
