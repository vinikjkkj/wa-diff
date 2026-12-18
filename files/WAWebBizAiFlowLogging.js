__d(
  "WAWebBizAiFlowLogging",
  [
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebSMBUserJourneyLogger",
    "WAWebWamEnumSmbFeatureNameEnum",
    "WAWebWamEnumSmbUserActionTypeEnum",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("WAWebPonyfillsCryptoRandomUUID")();
    }
    function s(e, t, n, r) {
      d(
        n,
        e + "_started",
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        babelHelpers.extends({}, r, { flow_id: t }),
      );
    }
    function u(e, t, n, r, a) {
      d(
        r,
        e,
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM.API,
        babelHelpers.extends({}, a, { flow_id: t, result: n }),
      );
    }
    function c(e, t, n, r) {
      d(
        r,
        e + "_dropoff",
        o("WAWebWamEnumSmbUserActionTypeEnum").SMB_USER_ACTION_TYPE_ENUM
          .DISMISS,
        { flow_id: t, reason: n },
      );
    }
    function d(e, t, n, r) {
      var a;
      o("WAWebSMBUserJourneyLogger").SMBUserJourneyLogger.log({
        entryPoint: (a = e.entryPoint) != null ? a : void 0,
        extraAttributes: r,
        featureName: o("WAWebWamEnumSmbFeatureNameEnum").SMB_FEATURE_NAME_ENUM
          .GEN_AI_AGENT,
        stickyEntryPoint: !1,
        surface: e.surface,
        userActionTarget: t,
        userActionType: n,
      });
    }
    ((l.makeBizAiFlowId = e),
      (l.logBizAiFlowStarted = s),
      (l.logBizAiFlowTerminal = u),
      (l.logBizAiFlowDropoff = c),
      (l.logBizAiFlowEvent = d));
  },
  98,
);
