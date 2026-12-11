__d(
  "WAWebCustomerManagerFilterJourneyEvents",
  [
    "WAWebCustomerManagerFilterLogFields",
    "WAWebCustomerManagerWamLogging",
    "WAWebWamEnumSmbUserActionTypeEnum",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: babelHelpers.extends(
          {
            active_filter_count: n.active_filter_count,
            filter_application_id: n.filter_application_id,
          },
          o("WAWebCustomerManagerFilterLogFields").loggedFilter(t),
          {
            filter_operation: n.filter_operation,
            selected_count: n.selected_count,
          },
        ),
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: "customer_manager_filter_apply",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function s(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: babelHelpers.extends(
          {
            action_status: n.action_status,
            filter_application_id: n.filter_application_id,
          },
          o("WAWebCustomerManagerFilterLogFields").loggedFilter(t),
          { has_more_rows: n.has_more_rows, result_count: n.result_count },
        ),
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: "customer_manager_filter_result_view",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    ((l.filterApply = e), (l.filterResultView = s));
  },
  98,
);
