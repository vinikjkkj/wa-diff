__d(
  "AdsXDestinationDataLoader",
  ["AdsGraphAPI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 150,
      s = 400;
    function u(t, n, r) {
      return o("AdsGraphAPI")
        .get(i.id)
        .search("addestination")
        .get({
          account_id: n,
          object_id: t,
          object_platform: r,
          scraped_image_min_height: e,
          scraped_image_min_width: s,
        });
    }
    function c(t, n) {
      return o("AdsGraphAPI")
        .get(i.id)
        .search("addestination")
        .get({
          account_id: n,
          object_url: t,
          scraped_image_min_height: e,
          scraped_image_min_width: s,
        });
    }
    function d(t, n) {
      return o("AdsGraphAPI")
        .get(i.id)
        .search("addestination")
        .get({
          account_id: n,
          forceMobileStore: !0,
          object_url: t,
          scraped_image_min_height: e,
          scraped_image_min_width: s,
        });
    }
    function m(t) {
      return o("AdsGraphAPI")
        .get(i.id)
        .search("addestination")
        .get({
          object_id: t,
          scraped_image_min_height: e,
          scraped_image_min_width: s,
        });
    }
    function p(e, t) {
      var n = e.minHeight,
        r = e.minWidth,
        a = e.websiteURL;
      return o("AdsGraphAPI")
        .get(i.id)
        .search("addestination")
        .get({
          account_id: t,
          object_url: a,
          scraped_image_min_height: n,
          scraped_image_min_width: r,
        });
    }
    ((l.loadApp = u),
      (l.loadAppByStoreURL = c),
      (l.loadAppStoreListingByStoreURL = d),
      (l.loadPage = m),
      (l.loadWebsite = p));
  },
  98,
);
