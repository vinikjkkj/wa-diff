__d(
  "AdsLimitsAccountUserAdLimitReachedPlugin",
  [
    "fbt",
    "AdLimitsGuidanceCardStrings",
    "AdLimitsStatusUtils",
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
        key: "accountUserAtLimit",
        scope: o("AdsLimitsNoticePluginType").AdsLimitsScopeLevel.ACCOUNT,
        isAdmin: !1,
        level: "AD_LIMIT_REACHED",
        status: r("AdsError").Level.WARN,
        primaryCTA: (e = o("AdsLimitsNoticeCTAs")).viewAdsForPageCTA,
        secondaryCTA: {
          onClick: e.notifyAdminCTA.onClick,
          label: e.notifyAdminCTA.label,
          onSuccessMessage: o("AdLimitsGuidanceCardStrings")
            .AD_LIMIT_USER_REQUEST_SUCCESS_MESSAGE,
          getIsVisible: e.notifyAdminCTA.getIsVisible,
        },
        message: function (t) {
          var e = t.deliveryDateFormatted,
            n = t.isPageValueMixed,
            a = t.pageName;
          return e != null && a != null && r("isTruthy")(n)
            ? s._(/*BTDS*/ "", [
                s._param("Last delivery date", e),
                s._param("Page name", a),
                s._param(
                  "Link to Ad Limit help tray article",
                  o("AdLimitsStatusUtils").adLimitLearnMoreLink(),
                ),
              ])
            : e != null
              ? s._(/*BTDS*/ "", [
                  s._param("Last delivery date", e),
                  s._param(
                    "Link to Ad Limit help tray article",
                    o("AdLimitsStatusUtils").adLimitLearnMoreLink(),
                  ),
                ])
              : a != null && r("isTruthy")(n)
                ? s._(/*BTDS*/ "", [
                    s._param("Page name", a),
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
      c = u;
    l.default = c;
  },
  226,
);
