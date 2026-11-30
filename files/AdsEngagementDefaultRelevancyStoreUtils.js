__d(
  "AdsEngagementDefaultRelevancyStoreUtils",
  ["AdsObjectLevelToFragmentStore", "adsCFCampaignIsNewID"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (
        e == null ||
        r("adsCFCampaignIsNewID")(e) ||
        ((t = r("AdsObjectLevelToFragmentStore").get("ad_set")) == null
          ? void 0
          : t.isNew(e)) === !0
      );
    }
    l.isUnpublishedCreation = e;
  },
  98,
);
