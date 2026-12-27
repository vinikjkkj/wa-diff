__d(
  "AdsLimitsAccountAdminZeroAdLimitPlugin",
  [
    "fbt",
    "AdsError",
    "AdsLimitsNoticeCTAs",
    "AdsLimitsNoticePluginType",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
        type: "adsLimitsNotice",
        key: "accountAdminAtZero",
        scope: o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT,
        isAdmin: !0,
        level: "AD_LIMIT_IS_ZERO",
        status: r("AdsError").Level.WARN,
        primaryCTA: o("AdsLimitsNoticeCTAs").manageAdLimitsCTA,
        learnMoreComponent: o("AdsLimitsNoticeCTAs").learnMoreComponent,
        message: function (t) {
          var e = t.isPageValueMixed,
            n = t.pageName;
          return n != null && r("isTruthy")(e)
            ? s._(/*BTDS*/ "", [s._param("Page name", n)])
            : s._(/*BTDS*/ "");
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
