__d(
  "AdsLimitsNoticePlugins",
  [
    "AdsLimitsAccountAdminAdLimitReachedPlugin",
    "AdsLimitsAccountAdminNearAdLimitPlugin",
    "AdsLimitsAccountAdminZeroAdLimitPlugin",
    "AdsLimitsAccountUserAdLimitReachedPlugin",
    "AdsLimitsAccountUserNearAdLimitPlugin",
    "AdsLimitsAccountUserZeroAdLimitPlugin",
    "AdsLimitsPageAdminAdLimitReachedPlugin",
    "AdsLimitsPageAdminNearAdLimitPlugin",
    "AdsLimitsPageUserAdLimitReachedPlugin",
    "AdsLimitsPageUserNearAdLimitPlugin",
    "adsPluginsFactory",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("adsPluginsFactory")(function () {
      return [
        n("AdsLimitsAccountAdminAdLimitReachedPlugin"),
        n("AdsLimitsAccountAdminZeroAdLimitPlugin"),
        n("AdsLimitsAccountAdminNearAdLimitPlugin"),
        n("AdsLimitsAccountUserAdLimitReachedPlugin"),
        n("AdsLimitsAccountUserZeroAdLimitPlugin"),
        n("AdsLimitsAccountUserNearAdLimitPlugin"),
        n("AdsLimitsPageAdminAdLimitReachedPlugin"),
        n("AdsLimitsPageAdminNearAdLimitPlugin"),
        n("AdsLimitsPageUserAdLimitReachedPlugin"),
        n("AdsLimitsPageUserNearAdLimitPlugin"),
      ];
    });
    a.exports = e;
  },
  null,
);
