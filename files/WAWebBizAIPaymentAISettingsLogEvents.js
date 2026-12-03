__d(
  "WAWebBizAIPaymentAISettingsLogEvents",
  [
    "WAWebBizAIPaymentSettingsUtils",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
    "WAWebWamEnumSurfaceType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "payment_methods",
      s = "payment";
    function u() {
      g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AGENT_EDIT_FIELD_BOTTOM_SHEET,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        null,
        { type: e },
      );
    }
    function c() {
      (g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AGENT_EDIT_FIELD_BOTTOM_SHEET,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        "ai_settings",
        { type: e },
      ),
        g(
          o("WAWebWamEnumSurfaceType").SURFACE_TYPE
            .GEN_AI_AI_HUB_SAMPLE_RESPONSE_MANUAL,
          o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM
            .CLICK,
          "payment_ai_settings",
          { type: s },
        ));
    }
    function d() {
      g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AI_HUB_SAMPLE_RESPONSE_MANUAL,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        "payment_ai_settings",
        { type: s },
      );
    }
    function m(e) {
      g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AI_HUB_SAMPLE_RESPONSE_MANUAL,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        "payment_ai_settings_mode_select",
        { payment_agent_mode: f(e), type: s },
      );
    }
    function p(t) {
      (g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AGENT_EDIT_FIELD_BOTTOM_SHEET,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        "payment_agent_mode",
        { mode: f(t), type: e },
      ),
        g(
          o("WAWebWamEnumSurfaceType").SURFACE_TYPE
            .GEN_AI_AI_HUB_SAMPLE_RESPONSE_MANUAL,
          o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM
            .CLICK,
          "payment_ai_settings_save",
          { payment_agent_mode: f(t), type: s },
        ));
    }
    function _(t, n) {
      g(
        o("WAWebWamEnumSurfaceType").SURFACE_TYPE
          .GEN_AI_AGENT_EDIT_FIELD_BOTTOM_SHEET,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.API,
        "update_payment_agent_mode_gql_response",
        { payment_agent_mode: f(n), result: t ? "success" : "fail", type: e },
      );
    }
    function f(e) {
      return o("WAWebBizAIPaymentSettingsUtils").getPaymentAgentModeInput(e)
        .payment_agent_mode;
    }
    function g(e, t, n, r) {
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
        extraAttributes: r,
        featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
          .GEN_AI_AGENT,
        surface: e,
        userActionTarget: n != null ? n : void 0,
        userActionType: t,
      });
    }
    ((l.logViewPaymentAISettingsLink = u),
      (l.logClickPaymentAISettingsLink = c),
      (l.logViewPaymentAISettings = d),
      (l.logSelectPaymentAISettingsMode = m),
      (l.logSavePaymentAISettings = p),
      (l.logPaymentAgentModeSaveResult = _));
  },
  98,
);
