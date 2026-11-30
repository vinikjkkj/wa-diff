__d(
  "AdsEventsManagerAppCustomConversionEligibilityDataManager",
  [
    "AsyncTypedRequest",
    "FBLogger",
    "XAdsEventsManagerAppCustomConversionEligibilityControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        o = r(
          "XAdsEventsManagerAppCustomConversionEligibilityControllerRouteBuilder",
        ).buildUri({
          account_id: (t = e.adAccountID) != null ? t : void 0,
          business_id: (n = e.businessID) != null ? n : void 0,
        });
      return new (r("AsyncTypedRequest"))()
        .setURI(o)
        .promisePayload()
        .catch(function (e) {
          throw (
            r("FBLogger")("signals_core").warn(
              "Failed to load app custom conversion eligibility: %s",
              String(e),
            ),
            e
          );
        });
    }
    l.loadAppCustomConversionEligibility = e;
  },
  98,
);
