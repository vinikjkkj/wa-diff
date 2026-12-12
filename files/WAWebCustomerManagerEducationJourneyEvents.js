__d(
  "WAWebCustomerManagerEducationJourneyEvents",
  [
    "WAWebCustomerManagerWamLogging",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "customer_manager_education_banner",
      s = "customer_manager_education_dialog",
      u = "customer_manager_education_video";
    function c(e) {
      return e === "cm_education_customer_profiles"
        ? "customer_profiles"
        : e === "cm_education_find_and_organize"
          ? "find_and_organize"
          : e === "cm_education_getting_started"
            ? "getting_started"
            : e === "cm_education_importing_contacts"
              ? "importing_contacts"
              : "other";
    }
    function d(e) {
      return e === "cm_education_find_and_organize"
        ? "find_and_organize"
        : e === "cm_education_getting_started"
          ? "getting_started"
          : null;
    }
    function m(t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: { unit_count: t },
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_LIST,
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    function p(t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: t,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_LIST,
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function _() {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_LIST,
        userActionTarget: e,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function f(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: t,
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: s,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    function g(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: t,
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: s,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function h(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: { dismiss_method: t },
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: s,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.DISMISS,
      });
    }
    function y(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: t,
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: u,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function C(e, t) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: t,
        surface: o("WAWebCustomerManagerWamLogging").viewSurface(e),
        userActionTarget: u,
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.VIEW,
      });
    }
    ((l.toEducationUnitLogId = c),
      (l.toEducationClip = d),
      (l.viewEducationBanner = m),
      (l.clickEducationBanner = p),
      (l.dismissEducationBanner = _),
      (l.viewEducationDialog = f),
      (l.clickEducationDialog = g),
      (l.dismissEducationDialog = h),
      (l.clickEducationVideo = y),
      (l.viewEducationVideo = C));
  },
  98,
);
