__d(
  "adsCFGetBuyingType_HACK",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsDataAtom",
    "AdsSelectorUtils",
    "adsCFCampaignGroupRecordSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      return (
        (s || (s = r("AdsDataAtom"))).isDispatching() &&
          (s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              r("adsCFCampaignGroupRecordSelector"),
            ]),
          ),
        o("AdsAPICampaignGroupRecordUtils").getBuyingType(
          r("adsCFCampaignGroupRecordSelector")(),
        )
      );
    }
    l.default = u;
  },
  98,
);
