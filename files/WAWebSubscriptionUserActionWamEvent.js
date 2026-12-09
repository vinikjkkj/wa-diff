__d(
  "WAWebSubscriptionUserActionWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumWsuaAction",
    "WAWebWamEnumWsuaActionTarget",
    "WAWebWamEnumWsuaEntryPoint",
    "WAWebWamEnumWsuaPriceBillingPeriod",
    "WAWebWamEnumWsuaProductType",
    "WAWebWamEnumWsuaReferral",
    "WAWebWamEnumWsuaScreen",
    "WAWebWamEnumWsuaScreenElement",
    "WAWebWamEnumWsuaTier",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          SubscriptionUserAction: [
            7458,
            {
              dedupKey: [14, e.TYPES.INTEGER],
              wsuaAction: [1, o("WAWebWamEnumWsuaAction").WSUA_ACTION],
              wsuaActionTarget: [
                2,
                o("WAWebWamEnumWsuaActionTarget").WSUA_ACTION_TARGET,
              ],
              wsuaActiveSubscriptions: [10, e.TYPES.STRING],
              wsuaBenefitGroup: [11, e.TYPES.STRING],
              wsuaBenefitsShown: [9, e.TYPES.STRING],
              wsuaEligibleSubscriptions: [13, e.TYPES.STRING],
              wsuaEntryPoint: [
                24,
                o("WAWebWamEnumWsuaEntryPoint").WSUA_ENTRY_POINT,
              ],
              wsuaPriceAmountMinorUnits: [17, e.TYPES.INTEGER],
              wsuaPriceBillingLength: [18, e.TYPES.INTEGER],
              wsuaPriceBillingPeriod: [
                19,
                o("WAWebWamEnumWsuaPriceBillingPeriod")
                  .WSUA_PRICE_BILLING_PERIOD,
              ],
              wsuaPriceCurrency: [20, e.TYPES.STRING],
              wsuaPriceDisplayedText: [21, e.TYPES.STRING],
              wsuaPriceItemId: [22, e.TYPES.STRING],
              wsuaPriceOfferId: [23, e.TYPES.STRING],
              wsuaProductType: [
                3,
                o("WAWebWamEnumWsuaProductType").WSUA_PRODUCT_TYPE,
              ],
              wsuaQuickPromotionId: [4, e.TYPES.STRING],
              wsuaReferral: [5, o("WAWebWamEnumWsuaReferral").WSUA_REFERRAL],
              wsuaScreen: [6, o("WAWebWamEnumWsuaScreen").WSUA_SCREEN],
              wsuaScreenElement: [
                7,
                o("WAWebWamEnumWsuaScreenElement").WSUA_SCREEN_ELEMENT,
              ],
              wsuaSessionId: [8, e.TYPES.STRING],
              wsuaTier: [12, o("WAWebWamEnumWsuaTier").WSUA_TIER],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { SubscriptionUserAction: [] },
      );
    l.SubscriptionUserActionWamEvent = s;
  },
  98,
);
