__d(
  "AdsReservationPendingPredictionCampaignIDsReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.campaignID,
            r = n.isPending;
          return t.set(e, r);
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
