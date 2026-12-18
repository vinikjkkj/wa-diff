__d(
  "WAWebBizAdManagementOtherAccountAdsCheck",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.fbPageHasCreatedAd,
        n = e.isFacebookIdentity,
        o = e.waAdsIdentityPageHasCreatedAd;
      return !n && !t && o && r("justknobx")._("2624");
    }
    l.shouldCheckOtherAccountAds = e;
  },
  98,
);
