__d(
  "AdsStrongIDRejectionLogger",
  ["$InternalEnum", "AdsStrongIDWarningSampling", "FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
        AdCachedFields: "AdsAdgroupCombinedStore.getCachedByFieldsWithStrongID",
        AdSetCachedFields:
          "AdsCampaignCombinedStore.getCachedByFieldsWithStrongID",
        AdSetCachedObject:
          "AdsCampaignCombinedStore.getCachedObjectWithStrongID",
        AdmittedCampaignGroupSelection:
          "AdsCampaignCombinedListStore.getForAdmittedCampaignGroupSelection",
        CampaignCachedFields:
          "AdsCampaignGroupCombinedStore.getCachedByFieldsWithStrongID",
        CreativeTestingCampaignGroup:
          "AdsCreativeTestingCampaignGroupStore.getIsCreativeTestingWithStrongID",
        CampaignDraftFragmentGetFirstRaw:
          "AdsCampaignGroupDraftFragmentStore.getFirstRawWithStrongIDs",
        CampaignDraftFragmentIsFirstNew:
          "AdsCampaignGroupDraftFragmentStore.isFirstNewWithStrongIDs",
        CampaignGroupChildren:
          "AdsCampaignCombinedListStore.getForCheckedCampaignGroups",
        CampaignFullRecord:
          "AdsCampaignGroupCombinedStore.getRecordWithStrongID",
      }),
      s = n("$InternalEnum")({
        InvalidFBIDType: "invalid_fbid_type",
        EmptyFBID: "empty_fbid",
        WrongLevel: "wrong_level",
      });
    function u(t, n) {
      if (o("AdsStrongIDWarningSampling").SHOULD_LOG_STRONG_ID_WARNING) {
        var a = t,
          i = n;
        !e.isValid(a) ||
          !s.isValid(i) ||
          r("FBLogger")("ads", "strong_id_rejected")
            .blameToModule("m#AdsStrongIDRejectionLogger")
            .warn("Rejected strong ID in %s: %s", a, i);
      }
    }
    ((l.StrongIDReadAPI = e),
      (l.StrongIDRejectionReason = s),
      (l.logStrongIDRejection = u));
  },
  98,
);
