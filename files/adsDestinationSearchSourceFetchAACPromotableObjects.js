__d(
  "adsDestinationSearchSourceFetchAACPromotableObjects",
  ["AdsGraphAPI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .get({ fields: ["ad_account_promotable_objects"] })
        .then(function (e) {
          return e.ad_account_promotable_objects;
        });
    }
    l.default = e;
  },
  98,
);
