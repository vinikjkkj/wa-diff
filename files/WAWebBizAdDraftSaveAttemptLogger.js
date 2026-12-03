__d(
  "WAWebBizAdDraftSaveAttemptLogger",
  [
    "FBLogger",
    "WAWebBizAdDraftSaveDiagnostics",
    "WAWebLwiScreenWamEvent",
    "WAWebWamEnumLwiAdsIdentityType",
    "WAWebWamEnumLwiScreenAction",
    "WAWebWamEnumLwiScreenReference",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null
        ? "unknown"
        : e === "SAVED_AUDIENCE"
          ? "saved"
          : e === "NCPP"
            ? "suggested"
            : "other";
    }
    function s(e) {
      return e === "WAA" ? "WAA" : e === "FB" ? "FB" : "unknown";
    }
    function u(e) {
      try {
        return e == null ? void 0 : e();
      } catch (e) {
        return (_(), null);
      }
    }
    function c(e) {
      var t;
      return e.success
        ? e
        : {
            reason:
              (t = e.reason) != null
                ? t
                : o("WAWebBizAdDraftSaveDiagnostics").DraftSaveFailureReason
                    .UNKNOWN_FAILURE,
            success: !1,
          };
    }
    function d(e, t, n) {
      try {
        var r,
          a,
          i,
          l,
          s,
          u,
          c = t.success ? n : null,
          d = babelHelpers.extends(
            {
              audience_type:
                (r = e == null ? void 0 : e.audienceType) != null
                  ? r
                  : "unknown",
              draft_action:
                (a =
                  (i = e == null ? void 0 : e.operation) != null
                    ? i
                    : c == null
                      ? void 0
                      : c.operation) != null
                  ? a
                  : "unknown",
              event: "draft_save_attempt_v1",
              identity:
                (l = e == null ? void 0 : e.identity) != null ? l : "unknown",
              outcome: t.success ? "success" : "failure",
              reason: t.success ? "success" : t.reason,
            },
            t.success ? { draft_id: t.draftID } : {},
          ),
          m = new (o("WAWebLwiScreenWamEvent").LwiScreenWamEvent)({
            lwiAdsIdentityType: t.success
              ? o("WAWebWamEnumLwiAdsIdentityType").LWI_ADS_IDENTITY_TYPE.PAGE
              : void 0,
            lwiExtras: JSON.stringify(d),
            lwiFlowId:
              (s =
                (u = e == null ? void 0 : e.flowID) != null
                  ? u
                  : c == null
                    ? void 0
                    : c.flowID) != null
                ? s
                : void 0,
            lwiScreenAction: t.success
              ? o("WAWebWamEnumLwiScreenAction").LWI_SCREEN_ACTION
                  .LWI_ACTION_AD_CREATION_DRAFT_AD_SAVED
              : o("WAWebWamEnumLwiScreenAction").LWI_SCREEN_ACTION
                  .LWI_GENERIC_ERROR_SHOWN,
            lwiScreenReference: t.success
              ? o("WAWebWamEnumLwiScreenReference").LWI_SCREEN_REFERENCE
                  .LWI_SCREEN_PERFORMANCE
              : void 0,
          });
        m.commitAndWaitForFlush(!1).catch(_);
      } catch (e) {
        _();
      }
    }
    function m() {
      try {
        return r("justknobx")._("8805");
      } catch (e) {
        return (_(), !1);
      }
    }
    function p(e, t, n) {
      try {
        var r = new (o("WAWebLwiScreenWamEvent").LwiScreenWamEvent)({
          lwiAdsIdentityType: o("WAWebWamEnumLwiAdsIdentityType")
            .LWI_ADS_IDENTITY_TYPE.PAGE,
          lwiExtras: JSON.stringify({ draft_action: t, draft_id: n }),
          lwiFlowId: e,
          lwiScreenAction: o("WAWebWamEnumLwiScreenAction").LWI_SCREEN_ACTION
            .LWI_ACTION_AD_CREATION_DRAFT_AD_SAVED,
          lwiScreenReference: o("WAWebWamEnumLwiScreenReference")
            .LWI_SCREEN_REFERENCE.LWI_SCREEN_PERFORMANCE,
        });
        r.commitAndWaitForFlush(!1).catch(_);
      } catch (e) {
        _();
      }
    }
    function _() {
      try {
        r("FBLogger")("wa_ctwa_web").info(
          "Draft save outcome telemetry unavailable",
        );
      } catch (e) {
        return;
      }
    }
    ((l.getDraftSaveAudienceType = e),
      (l.getDraftSaveIdentity = s),
      (l.captureDraftSaveAttemptContext = u),
      (l.getDraftSaveAttemptOutcome = c),
      (l.logDraftSaveAttempt = d),
      (l.isDraftSaveAttemptObservabilityEnabled = m),
      (l.logLegacyDraftSaveSuccess = p));
  },
  98,
);
