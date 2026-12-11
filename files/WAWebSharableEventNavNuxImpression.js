__d(
  "WAWebSharableEventNavNuxImpression",
  [
    "WAWebBannerEventWamEvent",
    "WAWebWamEnumBannerOperations",
    "WAWebWamEnumBannerTypes",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = !1;
    function s() {
      e ||
        ((e = !0),
        new (o("WAWebBannerEventWamEvent").BannerEventWamEvent)({
          bannerOperation: o("WAWebWamEnumBannerOperations").BANNER_OPERATIONS
            .SHOWN,
          bannerType: o("WAWebWamEnumBannerTypes").BANNER_TYPES
            .WEB_SHARABLE_EVENTS_NAV_NUX,
        }).commit());
    }
    function u() {
      e = !1;
    }
    ((l.logSharableEventNavNuxShownOnce = s),
      (l.resetSharableEventNavNuxShownForTests = u));
  },
  98,
);
