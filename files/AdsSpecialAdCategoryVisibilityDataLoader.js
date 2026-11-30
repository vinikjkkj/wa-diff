__d(
  "AdsSpecialAdCategoryVisibilityDataLoader",
  [
    "AsyncRequest",
    "XAdsSpecialAdCategoryVisibilityAsyncControllerRouteBuilder",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r(
        "XAdsSpecialAdCategoryVisibilityAsyncControllerRouteBuilder",
      ).buildUri({ ad_account_id: e });
      return r("observeRuntimeType")(
        new (r("AsyncRequest"))()
          .setURI(t)
          .setMethod("GET")
          .setReadOnly(!0)
          .exec()
          .then(
            function (e) {
              var t = e.getPayload();
              return t == null ? [] : t;
            },
            function (e) {
              return [];
            },
          ),
        "AdsSpecialAdCategoryVisibilityDataLoader.genContent.return",
      );
    }
    l.genContent = e;
  },
  98,
);
