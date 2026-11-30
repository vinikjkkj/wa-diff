__d(
  "adsCFCampaignCustomAudienceSpecReducer",
  [
    "AdsBuyingTypes",
    "AdsCFCampaignUtils",
    "AdsCampaignRecordAccessors",
    "AdsDataAtom",
    "AdsMutators",
    "AdsSelectorUtils",
    "AdsTargetingCustomAudienceFromURLUtils",
    "adsCFActiveCampaignIDSelector",
    "adsCFCampaignURLParamsCustomAudiencesSelector",
    "adsCFGetBuyingType_HACK",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = [
        r("adsCFActiveCampaignIDSelector"),
        r("adsCFCampaignURLParamsCustomAudiencesSelector"),
      ],
      c = function (n, a) {
        if (
          ((s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens(u),
          ),
          !o("AdsCFCampaignUtils").shouldRegenerateCampaign(a.type))
        )
          return n;
        var t = r("adsCFCampaignURLParamsCustomAudiencesSelector")();
        if (
          !o(
            "AdsTargetingCustomAudienceFromURLUtils",
          ).isInitiatedFromCASuccessDialog() ||
          t.size === 0
        )
          return n;
        var i = r("adsCFGetBuyingType_HACK")();
        return o("AdsMutators").mutateEach(
          n,
          r("adsCFActiveCampaignIDSelector")().ids,
          function (e) {
            if (
              !o("AdsCFCampaignUtils").isNew(e) ||
              i === r("AdsBuyingTypes").RESERVED
            )
              return e;
            var n = e;
            return (
              (n = r(
                "AdsCampaignRecordAccessors",
              ).targeting.custom_audiences.set(r("immutable").fromJS(t), n)),
              n
            );
          },
        );
      },
      d = c;
    l.default = d;
  },
  98,
);
