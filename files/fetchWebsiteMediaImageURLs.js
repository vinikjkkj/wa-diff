__d(
  "fetchWebsiteMediaImageURLs",
  [
    "AdsManagerRelayEnvironment",
    "AdsMetadataWebsiteMediaUtils",
    "RelayHooks",
    "fetchWebsiteMediaImageURLsQuery.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e !== void 0 ? e : (e = n("fetchWebsiteMediaImageURLsQuery.graphql")),
      u = "preload_fetch_website_media_images";
    function c(e, t) {
      return o("RelayHooks")
        .fetchQuery(
          r("AdsManagerRelayEnvironment"),
          s,
          { url: t, adAccountId: e, caller: u },
          { fetchPolicy: "store-or-network" },
        )
        .toPromise()
        .then(function (e) {
          var t, n;
          return (t =
            e == null ||
            (n = e.xfb_creative_metadata_website_media_fields) == null ||
            (n = n.media) == null
              ? void 0
              : n.map(function (e) {
                  var t = o(
                      "AdsMetadataWebsiteMediaUtils",
                    ).buildWebsiteMediaObjectFromGraphQL(e),
                    n = t.image_asset_fbid,
                    r = t.image_url;
                  return { image_asset_fbid: n, image_url: r };
                })) != null
            ? t
            : [];
        });
    }
    l.fetchWebsiteMediaImageURLs = c;
  },
  98,
);
