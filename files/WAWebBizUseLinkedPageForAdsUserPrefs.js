__d(
  "WAWebBizUseLinkedPageForAdsUserPrefs",
  ["$InternalEnum", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored(["IsPagelessMode"]),
      s = e.IsPagelessMode;
    function u() {
      return r("WAWebUserPrefsStore").getUser(s) !== !0;
    }
    function c(e) {
      r("WAWebUserPrefsStore").setUser(s, !e);
    }
    ((l.BizUseLinkedPageForAdsUserPrefs = e),
      (l.getUseLinkedPageForAds = u),
      (l.saveUseLinkedPageForAds = c));
  },
  98,
);
