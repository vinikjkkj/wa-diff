__d(
  "WAWebCustomerManagerMetaOneEntryPointLogger",
  [
    "WAWebActiveSubscriptionProductTypes",
    "WAWebEligibleSubscriptionProductTypes",
    "WAWebSubscriptionUserActionWamEvent",
    "WAWebWamEnumWsuaAction",
    "WAWebWamEnumWsuaActionTarget",
    "WAWebWamEnumWsuaProductType",
    "WAWebWamEnumWsuaReferral",
    "WAWebWamEnumWsuaScreen",
    "WAWebWamEnumWsuaScreenElement",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      lock_card: o("WAWebWamEnumWsuaScreenElement").WSUA_SCREEN_ELEMENT
        .UPSELL_CARD,
      trial_banner: o("WAWebWamEnumWsuaScreenElement").WSUA_SCREEN_ELEMENT
        .UPSELL_BANNER,
    };
    function s(t, n) {
      d(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.VIEW,
        o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.CUSTOMER_MANAGER,
        e[t],
        n,
      );
    }
    function u(t, n) {
      d(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.CLICK,
        o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.CUSTOMER_MANAGER,
        e[t],
        n,
      );
    }
    function c(e) {
      d(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.VIEW,
        o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.SUBSCRIPTION_MOBILE_HANDOFF,
        void 0,
        e,
      );
    }
    function d(e, t, n, r) {
      new (o(
        "WAWebSubscriptionUserActionWamEvent",
      ).SubscriptionUserActionWamEvent)(
        babelHelpers.extends(
          {
            wsuaAction: e,
            wsuaActionTarget: o("WAWebWamEnumWsuaActionTarget")
              .WSUA_ACTION_TARGET.GET_META_ONE_BUSINESS,
            wsuaActiveSubscriptions: o(
              "WAWebActiveSubscriptionProductTypes",
            ).getActiveSubscriptionProductTypes(),
            wsuaEligibleSubscriptions: o(
              "WAWebEligibleSubscriptionProductTypes",
            ).getEligibleSubscriptionProductTypes(),
            wsuaProductType: o("WAWebWamEnumWsuaProductType").WSUA_PRODUCT_TYPE
              .META_ONE_BUSINESS,
            wsuaReferral: o("WAWebWamEnumWsuaReferral").WSUA_REFERRAL
              .CUSTOMER_MANAGER,
            wsuaScreen: t,
          },
          n != null ? { wsuaScreenElement: n } : {},
          { wsuaSessionId: r },
        ),
      ).commit();
    }
    ((l.logCustomerManagerMetaOneEntryPointView = s),
      (l.logCustomerManagerMetaOneEntryPointClick = u),
      (l.logCustomerManagerMetaOneMobileHandoffView = c));
  },
  98,
);
