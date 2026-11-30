__d(
  "loadAdsCreativeFeaturesEligibilityMap",
  [
    "AsyncTypedRequest",
    "FBLogger",
    "XAdsProductPlatformAdAccountFeatureEligibilityMapController",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.accountID,
        n = e.campaignGroupID,
        o = r("XAdsProductPlatformAdAccountFeatureEligibilityMapController")
          .getURIBuilder()
          .setInt("adaccountid", t);
      n != null && o.setInt("campaigngroupid", n);
      var a = o.getURI();
      try {
        var i = await new (r("AsyncTypedRequest"))(a).promisePayload();
        return i;
      } catch (e) {
        throw (
          r("FBLogger")("ads")
            .catching(r("err")(String(e)))
            .warn(
              "Music on Reels eligibility map fetch failed for creative feature eligibility data",
            ),
          e
        );
      }
    }
    l.default = e;
  },
  98,
);
