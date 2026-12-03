__d(
  "adsCallToActionFilterTypesIfAssetFeedAd",
  [
    "AdsAssetFeedUtils",
    "AdsCallToActionTypes",
    "AdsDynamicAdsUtils",
    "AdsPACSupportedLinkCTAs",
    "NonURLLinkCTATypes",
    "enumObjectKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = t;
      if (
        o("AdsAssetFeedUtils").isAdgroupUsingNonDofAssetFeedSpec(e) &&
        !o("AdsAssetFeedUtils").isDofMessagingDestinationAdgroupFromSpec(e)
      ) {
        var a = r("enumObjectKeys")(r("NonURLLinkCTATypes"));
        if (
          o("AdsAssetFeedUtils").hasPlacementCustomizationFromRecord(e) ||
          o("AdsDynamicAdsUtils").isDynamicAd(e)
        ) {
          var i = (
            o("AdsAssetFeedUtils").hasCarouselFormat(e)
              ? []
              : r("AdsPACSupportedLinkCTAs")
          ).concat(["GET_OFFER"]);
          a = a.filter(function (e) {
            return (
              e !== "MESSAGE_PAGE" && !i.includes(e) && e !== "WHATSAPP_MESSAGE"
            );
          });
        }
        n = n.filter(function (e) {
          return e && e.name && !a.includes(e.name);
        });
      }
      return (
        o("AdsAssetFeedUtils").isDLOAdgroupFromRecord(e) &&
          !n.includes(r("AdsCallToActionTypes").TYPES.GET_OFFER) &&
          n.push(r("AdsCallToActionTypes").TYPES.GET_OFFER),
        n
      );
    }
    l.default = e;
  },
  98,
);
