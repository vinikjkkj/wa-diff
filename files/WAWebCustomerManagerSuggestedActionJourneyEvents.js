__d(
  "WAWebCustomerManagerSuggestedActionJourneyEvents",
  ["WAWebCustomerManagerWamLogging", "WAWebWamEnumSmbUserActionTypeEnum"],
  function (t, n, r, o, a, i, l) {
    var e = "customer_manager_suggested_action";
    function s(t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: n,
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(t),
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    function u(t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: { card: n },
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(t),
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function c(t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: { card: n },
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(t),
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    ((l.viewSuggestedAction = s),
      (l.clickSuggestedAction = u),
      (l.dismissSuggestedAction = c));
  },
  98,
);
