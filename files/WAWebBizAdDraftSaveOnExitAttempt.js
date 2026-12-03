__d(
  "WAWebBizAdDraftSaveOnExitAttempt",
  [
    "fbt",
    "FBLogger",
    "WAWebBizAdDraftSaveAttemptLogger",
    "WAWebBizAdDraftSaveDiagnostics",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "justknobx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    async function c(e) {
      var t = e.captureAttemptContext,
        n = e.onResult,
        a = e.saveDraft,
        i = o(
          "WAWebBizAdDraftSaveAttemptLogger",
        ).isDraftSaveAttemptObservabilityEnabled(),
        l = i
          ? o(
              "WAWebBizAdDraftSaveAttemptLogger",
            ).captureDraftSaveAttemptContext(t)
          : null,
        s = {
          reason: o("WAWebBizAdDraftSaveDiagnostics").DraftSaveFailureReason
            .UNEXPECTED_EXCEPTION,
          success: !1,
        },
        u,
        c = !1;
      try {
        try {
          var _ = await a({
            logOutcome: i,
            onSuccessContext: i
              ? function (e) {
                  u = e;
                }
              : void 0,
          });
          ((s = o(
            "WAWebBizAdDraftSaveAttemptLogger",
          ).getDraftSaveAttemptOutcome(_)),
            (c = !_.success));
        } catch (e) {
          ((s = {
            reason: o(
              "WAWebBizAdDraftSaveDiagnostics",
            ).classifyDraftSaveException(e),
            success: !1,
          }),
            p(e));
        }
        var f = "saved";
        if (!s.success) {
          if (c)
            try {
              r("FBLogger")("wa_ctwa_web").mustfix(
                "Draft save on exit returned failure",
              );
            } catch (e) {}
          (d(), (f = m()));
        }
        n(f);
      } finally {
        i && o("WAWebBizAdDraftSaveAttemptLogger").logDraftSaveAttempt(l, s, u);
      }
    }
    function d() {
      try {
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, {
            id: o("WAWebToast.react").genId(),
            msg: s._(/*BTDS*/ ""),
          }),
        );
      } catch (e) {
        _(e, "Draft save failure toast unavailable");
      }
    }
    function m() {
      try {
        return r("justknobx")._("7768") ? "cancelled" : "discarded";
      } catch (e) {
        return (_(e, "Draft save retention policy unavailable"), "cancelled");
      }
    }
    function p(e) {
      try {
        r("FBLogger")("wa_ctwa_web")
          .catching(
            r("getErrorSafe")(
              e instanceof
                o("WAWebBizAdDraftSaveDiagnostics").DraftSaveSerializationError
                ? e.cause
                : e,
            ),
          )
          .mustfix("Draft save on exit failed");
      } catch (e) {
        return;
      }
    }
    function _(e, t) {
      try {
        r("FBLogger")("wa_ctwa_web").catching(r("getErrorSafe")(e)).info(t);
      } catch (e) {
        return;
      }
    }
    l.runDraftSaveOnExitAttempt = c;
  },
  226,
);
