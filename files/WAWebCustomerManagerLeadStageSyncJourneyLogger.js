__d(
  "WAWebCustomerManagerLeadStageSyncJourneyLogger",
  [
    "WAWebLeadStage",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      c({
        extraAttributes: {
          duration_ms: e.durationMs,
          error_name: e.errorName,
          operation: e.operation,
          stage:
            e.stage == null
              ? null
              : o("WAWebLeadStage").getLeadStageCanonicalName(e.stage),
          status: e.status,
        },
        userActionTarget: "customer_manager_lead_stage_mirror",
      });
    }
    function s(e, t, n) {
      var r =
        t == null ? null : o("WAWebLeadStage").getLeadStageFromServerId(t);
      c({
        extraAttributes: {
          outcome: e,
          stage:
            r == null ? null : o("WAWebLeadStage").getLeadStageCanonicalName(r),
          stage_id: t,
          trigger: n,
        },
        userActionTarget: "customer_manager_lead_stage_server_apply",
      });
    }
    function u(e) {
      var t = {
        applied: 0,
        cleared: 0,
        failed: 0,
        gate_off: 0,
        ineligible: 0,
        labels_syncing: 0,
        no_lead_list: 0,
        unchanged: 0,
        unknown_stage: 0,
        unresolved_chat: 0,
      };
      for (var n of e.outcomes) t[n] += 1;
      c({
        extraAttributes: {
          applied_count: t.applied,
          duration_ms: e.durationMs,
          failed_count: t.failed,
          gate_off_count: t.gate_off,
          ineligible_count: t.ineligible,
          labels_syncing_count: t.labels_syncing,
          no_lead_list_count: t.no_lead_list,
          profile_count: e.profileCount,
          result: e.result,
          staged_profile_count: e.outcomes.length,
          trigger: e.trigger,
          unchanged_count: t.unchanged,
          unknown_stage_count: t.unknown_stage,
          unresolved_chat_count: t.unresolved_chat,
        },
        userActionTarget: "customer_manager_lead_stage_repull",
      });
    }
    function c(e) {
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log(
        babelHelpers.extends({}, e, {
          featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
            .CUSTOMER_MANAGER,
          stickyEntryPoint: !1,
          surface: o("WAWebWamEnumSurfaceType").SURFACE_TYPE
            .CUSTOMER_MANAGER_LIST,
          userActionType: o("WAWebWamEnumSmbUserActionTypeEnum")
            .SMB_USER_ACTION_TYPE_ENUM.WRITE,
        }),
      );
    }
    ((l.leadStageMirrorResult = e),
      (l.leadStageServerApplyResult = s),
      (l.leadStageRepullResult = u));
  },
  98,
);
