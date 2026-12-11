__d(
  "WAWebCustomerManagerLeadStageJourneyEvents",
  [
    "WAWebCustomerManagerWamLogging",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: u(e),
        surface: c(e.source),
        userActionTarget: "customer_manager_lead_stage_change",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.CLICK,
      });
    }
    function s(e, t, n) {
      o("WAWebCustomerManagerWamLogging").logCustomerManagerJourney({
        extraAttributes: babelHelpers.extends({}, u(e), {
          action_status: d(t, n),
          failure_count: n,
          success_count: t,
        }),
        surface: c(e.source),
        userActionTarget: "customer_manager_lead_stage_save_result",
        userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
          .SMB_USER_ACTION_TYPE_ENUM.WRITE,
      });
    }
    function u(e) {
      return babelHelpers.extends(
        {
          affected_customer_count: e.affectedCustomerCount,
          new_stage: e.newStage,
          operation_id: e.operationId,
          operation_source: e.source,
        },
        e.previousStage != null ? { previous_stage: e.previousStage } : {},
      );
    }
    function c(e) {
      return e === "pipeline_drag"
        ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE.CUSTOMER_MANAGER_PIPELINE
        : e === "profile_change_list"
          ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE
              .CUSTOMER_MANAGER_PROFILE_DRAWER
          : e === "bulk_change_list" || e === "row_change_list"
            ? o("WAWebWamEnumSurfaceType").SURFACE_TYPE.CUSTOMER_MANAGER_LIST
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function d(e, t) {
      return t === 0 ? "success" : e === 0 ? "failure" : "partial_success";
    }
    ((l.logLeadStageChange = e), (l.logLeadStageSaveResult = s));
  },
  98,
);
