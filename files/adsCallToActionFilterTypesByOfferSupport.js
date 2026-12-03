__d(
  "adsCallToActionFilterTypesByOfferSupport",
  ["AdsAPIObjectives", "AdsCallToActionTypes"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o = e;
      return (
        t.forEach(function (e, t) {
          n[t]
            ? (o = o.filter(function (e) {
                return e !== r("AdsCallToActionTypes").TYPES.GET_OFFER;
              }))
            : ((o = o.filter(function (e) {
                return e !== r("AdsCallToActionTypes").TYPES.GET_OFFER_VIEW;
              })),
              e === r("AdsAPIObjectives").STORE_VISITS &&
                (o = o.filter(function (e) {
                  return e !== r("AdsCallToActionTypes").TYPES.GET_OFFER;
                })));
        }),
        o
      );
    }
    l.default = e;
  },
  98,
);
