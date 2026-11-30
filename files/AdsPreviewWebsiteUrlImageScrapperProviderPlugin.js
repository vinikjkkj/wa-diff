__d(
  "AdsPreviewWebsiteUrlImageScrapperProviderPlugin",
  [
    "AsyncTypedRequest",
    "SignalsLaminarHelpers",
    "XAdPreviewUrlImageScrapperController",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
        s,
        function (e) {
          return e;
        },
      ),
    };
    function s(e) {
      var t = r("XAdPreviewUrlImageScrapperController")
        .getURIBuilder()
        .setString("website_url", e)
        .getURI();
      return new (r("AsyncTypedRequest"))(t).promisePayload();
    }
    var u = e;
    l.default = u;
  },
  98,
);
