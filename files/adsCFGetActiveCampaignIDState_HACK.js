__d(
  "adsCFGetActiveCampaignIDState_HACK",
  ["AdsCFActiveCampaignIDStore", "AdsDataAtom"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s() {
      return (
        (e || (e = r("AdsDataAtom"))).isDispatching() &&
          (e || (e = r("AdsDataAtom"))).waitFor([
            r("AdsCFActiveCampaignIDStore").getDispatchToken(),
          ]),
        r("AdsCFActiveCampaignIDStore").getState()
      );
    }
    l.default = s;
  },
  98,
);
