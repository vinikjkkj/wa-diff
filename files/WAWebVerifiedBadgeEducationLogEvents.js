__d(
  "WAWebVerifiedBadgeEducationLogEvents",
  [
    "WAWebActiveSubscriptionProductTypes",
    "WAWebEligibleSubscriptionProductTypes",
    "WAWebSubscriptionUserActionWamEvent",
    "WAWebWamEnumWsuaActionTarget",
    "WAWebWamEnumWsuaProductType",
    "WAWebWamEnumWsuaReferral",
    "WAWebWamEnumWsuaScreen",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      new (o(
        "WAWebSubscriptionUserActionWamEvent",
      ).SubscriptionUserActionWamEvent)({
        wsuaAction: e,
        wsuaActionTarget: o("WAWebWamEnumWsuaActionTarget").WSUA_ACTION_TARGET
          .GET_META_ONE_BUSINESS,
        wsuaActiveSubscriptions: o(
          "WAWebActiveSubscriptionProductTypes",
        ).getActiveSubscriptionProductTypes(),
        wsuaEligibleSubscriptions: o(
          "WAWebEligibleSubscriptionProductTypes",
        ).getEligibleSubscriptionProductTypes(),
        wsuaProductType: o("WAWebWamEnumWsuaProductType").WSUA_PRODUCT_TYPE
          .META_ONE_BUSINESS,
        wsuaReferral: o("WAWebWamEnumWsuaReferral").WSUA_REFERRAL
          .META_ONE_ELIGIBLE_BOTTOMSHEET,
        wsuaScreen: o("WAWebWamEnumWsuaScreen").WSUA_SCREEN
          .META_ONE_ELIGIBLE_BOTTOMSHEET,
        wsuaSessionId: t,
      }).commit();
    }
    l.logVerifiedBadgeEducationUpsell = e;
  },
  98,
);
