__d(
  "WAWebBizUseLinkedPageForAdsUserPrefs",
  ["$InternalEnum", "WAWebBizProfileGatingUtils", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored(["IsPagelessMode"]),
      s = e.IsPagelessMode;
    function u(e) {
      return (
        o("WAWebBizProfileGatingUtils").isUseLinkedPageForAdsSettingEnabled() &&
        (e || !c())
      );
    }
    function c() {
      return r("WAWebUserPrefsStore").getUser(s) !== !0;
    }
    function d(e) {
      r("WAWebUserPrefsStore").setUser(s, !e);
    }
    ((l.BizUseLinkedPageForAdsUserPrefs = e),
      (l.prefersWhatsAppAdsIdentityPageForAds = u),
      (l.getUseLinkedPageForAds = c),
      (l.saveUseLinkedPageForAds = d));
  },
  98,
);
