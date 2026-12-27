__d(
  "AdsLimitsAccountUserZeroAdLimitPlugin",
  [
    "fbt",
    "AdsError",
    "AdsLimitsNoticeCTAs",
    "AdsLimitsNoticePluginType",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = {
        type: "adsLimitsNotice",
        key: "accountUserAtZero",
        scope: o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT,
        isAdmin: !1,
        level: "AD_LIMIT_IS_ZERO",
        status: r("AdsError").Level.WARN,
        primaryCTA: {
          onClick: (e = o("AdsLimitsNoticeCTAs")).notifyAdminCTA.onClick,
          label: e.notifyAdminCTA.label,
          onSuccessMessage: s._(/*BTDS*/ ""),
          getIsVisible: e.notifyAdminCTA.getIsVisible,
        },
        learnMoreComponent: e.learnMoreComponent,
        message: function (t) {
          var e = t.deliveryDateFormatted,
            n = t.isPageValueMixed,
            o = t.pageName;
          return e != null && o != null && r("isTruthy")(n)
            ? s._(/*BTDS*/ "", [
                s._param("Last delivery date", e),
                s._param("Page name", o),
              ])
            : e != null
              ? s._(/*BTDS*/ "", [s._param("Last delivery date", e)])
              : o != null && r("isTruthy")(n)
                ? s._(/*BTDS*/ "", [s._param("Page name", o)])
                : s._(/*BTDS*/ "");
        },
        title: function (t, n) {
          return t != null && r("isTruthy")(n)
            ? s._(/*BTDS*/ "", [s._plural(t, "Selected ads")])
            : s._(/*BTDS*/ "");
        },
      },
      c = u;
    l.default = c;
  },
  226,
);
