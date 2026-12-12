__d(
  "WAWebCustomerManagerOnboardingJourneyEvents",
  [
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return {
        entryPoint: o(
          "WAWebSMBUserJourneyLogger",
        ).SMBUserJourneyLogger.getEntryPoint(
          o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .CUSTOMER_MANAGER,
        ),
        flowId: o(
          "WAWebSMBUserJourneyLogger",
        ).SMBUserJourneyLogger.getSessionId(),
      };
    }
    function s(e) {
      p(
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.ENTER,
        "customer_manager_onboarding_start",
        {},
      );
    }
    function u(e, t) {
      p(
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        "customer_manager_onboarding_view",
        t,
      );
    }
    function c(e, t) {
      p(
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        "customer_manager_onboarding_action",
        t,
      );
    }
    function d(e, t) {
      p(
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        "customer_manager_onboarding_error_view",
        t,
      );
    }
    function m(e, t, n) {
      p(
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.API,
        "customer_manager_onboarding_result",
        {
          action_status: _(n) ? "success" : "failure",
          completion_attempt_id: t,
          onboarding_path: "trial",
        },
      );
    }
    function p(e, t, n, r) {
      var a;
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
        entryPoint: (a = e.entryPoint) != null ? a : void 0,
        extraAttributes: babelHelpers.extends({}, r, {
          onboarding_flow_id: e.flowId,
        }),
        featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
          .CUSTOMER_MANAGER,
        stickyEntryPoint: !1,
        surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .CUSTOMER_MANAGER_ACCESS,
        userActionTarget: n,
        userActionType: t,
      });
    }
    function _(e) {
      return e === "ACCESS_NOT_REQUIRED" ||
        e === "PAID_ACCESS" ||
        e === "TRIAL_ACTIVE"
        ? !0
        : e === "CM_UNAVAILABLE" ||
            e === "TRIAL_AVAILABLE" ||
            e === "TRIAL_EXPIRED" ||
            e === "TRIAL_UNAVAILABLE"
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.captureCustomerManagerOnboardingOrigin = e),
      (l.onboardingStart = s),
      (l.onboardingView = u),
      (l.onboardingAction = c),
      (l.onboardingErrorView = d),
      (l.onboardingTrialResult = m));
  },
  98,
);
