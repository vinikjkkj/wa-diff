__d(
  "adsLoadCampaignTemplateFragmentData",
  [
    "AdsApplicationIDs",
    "AdsDraftDraftSetCurrentDraftSuccessDataAction",
    "AdsDraftFragmentDataManager",
    "FBLogger",
    "adsCampaignTemplateFragmentStoreUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      try {
        (r("AdsDraftDraftSetCurrentDraftSuccessDataAction").dispatch(
          {
            accountID: t,
            adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
            draftID: e.draftID,
          },
          {
            line: "34",
            module: "adsLoadCampaignTemplateFragmentData.js",
            moduleID: i.id,
          },
        ),
          await r("AdsDraftFragmentDataManager").loadAll(e.fragmentIDs));
        var n = o(
          "adsCampaignTemplateFragmentStoreUtils",
        ).areCampaignTemplateFragmentsLoaded(e.fragmentIDs);
        return n
          ? (await o(
              "adsCampaignTemplateFragmentStoreUtils",
            ).revalidateCampaignTemplateFragments(e.fragmentIDs),
            !0)
          : (r("FBLogger")("ads").mustfix(
              "Could not hydrate applied campaign template fragments",
            ),
            !1);
      } catch (e) {
        return (
          r("FBLogger")("ads")
            .catching(r("getErrorSafe")(e))
            .mustfix("Could not hydrate applied campaign template fragments"),
          !1
        );
      }
    }
    l.default = e;
  },
  98,
);
