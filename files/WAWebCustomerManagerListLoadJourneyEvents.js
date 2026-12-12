__d(
  "WAWebCustomerManagerListLoadJourneyEvents",
  [
    "WAWebCustomerManagerWamLogging",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      p("customer_manager_list_load_start", "API", m(e, t));
    }
    function s(e, t) {
      p("customer_manager_list_load_result", "API", m(e, t));
    }
    function u(e) {
      p("customer_manager_list_retry_view", "VIEW", { load_attempt_id: e });
    }
    function c(e) {
      p("customer_manager_list_retry_click", "CLICK", { load_attempt_id: e });
    }
    function d(e) {
      p("customer_manager_list_error_view", "VIEW", e);
    }
    function m(e, t) {
      return t == null ? e : babelHelpers.extends({}, e, { page_number: t });
    }
    function p(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: n,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_LIST,
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM[t],
      });
    }
    ((l.listLoadStart = e),
      (l.listLoadResult = s),
      (l.viewListLoadRetry = u),
      (l.clickListLoadRetry = c),
      (l.viewListLoadError = d));
  },
  98,
);
