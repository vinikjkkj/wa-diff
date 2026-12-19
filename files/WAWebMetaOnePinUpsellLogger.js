__d(
  "WAWebMetaOnePinUpsellLogger",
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
    function e(e) {
      c(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.VIEW,
        o("WAWebWamEnumWsuaActionTarget").WSUA_ACTION_TARGET.UPSELL_CARD,
        e,
      );
    }
    function s(e) {
      c(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.CLICK,
        o("WAWebWamEnumWsuaActionTarget").WSUA_ACTION_TARGET
          .GET_META_ONE_BUSINESS,
        e,
      );
    }
    function u(e) {
      c(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.VIEW,
        o("WAWebWamEnumWsuaActionTarget").WSUA_ACTION_TARGET
          .META_ONE_BUSINESS_ENTRY_POINT,
        e,
      );
    }
    function c(e, t, n) {
      new (o(
        "WAWebSubscriptionUserActionWamEvent",
      ).SubscriptionUserActionWamEvent)({
        wsuaAction: e,
        wsuaActionTarget: t,
        wsuaActiveSubscriptions: o(
          "WAWebActiveSubscriptionProductTypes",
        ).getActiveSubscriptionProductTypes(),
        wsuaEligibleSubscriptions: o(
          "WAWebEligibleSubscriptionProductTypes",
        ).getEligibleSubscriptionProductTypes(),
        wsuaProductType: o("WAWebWamEnumWsuaProductType").WSUA_PRODUCT_TYPE
          .META_ONE_BUSINESS,
        wsuaReferral: o("WAWebWamEnumWsuaReferral").WSUA_REFERRAL.CHAT_PIN,
        wsuaScreen: o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.CHAT_HOME,
        wsuaScreenElement: o("WAWebWamEnumWsuaScreenElement")
          .WSUA_SCREEN_ELEMENT.CHAT_PIN,
        wsuaSessionId: n,
      }).commit();
    }
    ((l.logMetaOnePinUpsellShown = e),
      (l.logMetaOnePinUpsellExplore = s),
      (l.logMetaOnePinUpsellDialogOpened = u));
  },
  98,
);
