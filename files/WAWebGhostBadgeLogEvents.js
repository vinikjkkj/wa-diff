__d(
  "WAWebGhostBadgeLogEvents",
  [
    "WAWebActiveSubscriptionProductTypes",
    "WAWebEligibleSubscriptionProductTypes",
    "WAWebSubscriptionUserActionWamEvent",
    "WAWebWamEnumWsuaActionTarget",
    "WAWebWamEnumWsuaProductType",
    "WAWebWamEnumWsuaScreen",
    "WAWebWamEnumWsuaScreenElement",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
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
        wsuaScreen:
          t === "settings"
            ? o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.SETTINGS
            : t === "edit-profile"
              ? o("WAWebWamEnumWsuaScreen").WSUA_SCREEN.EDIT_PROFILE
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })(),
        wsuaScreenElement: o("WAWebWamEnumWsuaScreenElement")
          .WSUA_SCREEN_ELEMENT.GHOST_BADGE,
        wsuaSessionId: n,
      }).commit();
    }
    l.logGhostBadge = e;
  },
  98,
);
