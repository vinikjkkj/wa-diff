__d(
  "AdsReservationInAuctionPredictionManager",
  [
    "AdsReservationInAuctionConstants",
    "ReservationInAuctionEstimatesClient",
    "clearTimeout",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function () {
        function e() {
          this.$1 = new Map();
        }
        var t = e.prototype;
        return (
          (t.predictTargetFrequencyInAuction = function (t, n, a, i) {
            var e = this,
              l = this.$1.get(t);
            (l != null && r("clearTimeout")(l),
              (l = r("setTimeout")(function () {
                return e.$2(t, n, a, i);
              }, o("AdsReservationInAuctionConstants").TARGET_FREQUENCY_IN_AUCTION_DELAY)),
              this.$1.set(t, l));
          }),
          (t.$2 = function (t, n, r, a) {
            (this.$1.set(t, null),
              o("ReservationInAuctionEstimatesClient").callPredictionAPI(
                n,
                r,
                a,
              ));
          }),
          e
        );
      })(),
      s = new e();
    l.default = s;
  },
  98,
);
