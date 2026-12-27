__d(
  "AdsLimitsAccountAdminAdLimitReachedPlugin",
  [
    "fbt",
    "AdLimitsStatusUtils",
    "AdsError",
    "AdsLimitsNoticeCTAs",
    "AdsLimitsNoticePluginType",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        type: "adsLimitsNotice",
        key: "accountAdminAtLimit",
        scope: o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT,
        isAdmin: !0,
        level: "AD_LIMIT_REACHED",
        status: r("AdsError").Level.WARN,
        primaryCTA: o("AdsLimitsNoticeCTAs").viewAdsForPageCTA,
        secondaryCTA: o("AdsLimitsNoticeCTAs").manageAdLimitsCTA,
        message: function (t) {
          var e = t.isPageValueMixed,
            n = t.pageName;
          return n != null && r("isTruthy")(e)
            ? s._(/*BTDS*/ "", [
                s._param("Page name", n),
                s._param(
                  "Link to Ad Limit help tray article",
                  o("AdLimitsStatusUtils").adLimitLearnMoreLink(),
                ),
              ])
            : s._(/*BTDS*/ "", [
                s._param(
                  "Link to Ad Limit help tray article",
                  o("AdLimitsStatusUtils").adLimitLearnMoreLink(),
                ),
              ]);
        },
        title: function (t, n) {
          return t != null && r("isTruthy")(n)
            ? s._(/*BTDS*/ "", [s._plural(t, "Selected ads")])
            : s._(/*BTDS*/ "");
        },
      },
      u = e;
    l.default = u;
  },
  226,
);
