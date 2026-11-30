__d(
  "AdsReservationToggleReviewReserveDialogReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = n.campaignID,
            r = n.isReviewReserveDialogShown,
            o = r === void 0 ? !1 : r;
          return t.set(e, o);
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
