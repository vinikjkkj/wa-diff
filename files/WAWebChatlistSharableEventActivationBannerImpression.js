__d(
  "WAWebChatlistSharableEventActivationBannerImpression",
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
            .WEB_SHARABLE_EVENTS_ACTIVATION_BANNER,
        }).commit());
    }
    function u() {
      e = !1;
    }
    ((l.logChatlistSharableEventActivationBannerShownOnce = s),
      (l.resetChatlistSharableEventActivationBannerShownForTests = u));
  },
  98,
);
