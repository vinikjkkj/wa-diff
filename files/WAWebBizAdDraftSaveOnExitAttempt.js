__d(
  "WAWebBizAdDraftSaveOnExitAttempt",
  [
    "fbt",
    "FBLogger",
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
      var t = e.onResult,
        n = e.saveDraft;
      try {
        var o = await n();
        o.success
          ? t("saved")
          : (r("FBLogger")("wa_ctwa_web").mustfix(
              "Draft save on exit returned failure",
            ),
            d(),
            t(m()));
      } catch (e) {
        (r("FBLogger")("wa_ctwa_web")
          .catching(r("getErrorSafe")(e))
          .mustfix("Draft save on exit failed"),
          d(),
          t(m()));
      }
    }
    function d() {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, {
          id: o("WAWebToast.react").genId(),
          msg: s._(/*BTDS*/ ""),
        }),
      );
    }
    function m() {
      return r("justknobx")._("7768") ? "cancelled" : "discarded";
    }
    l.runDraftSaveOnExitAttempt = c;
  },
  226,
);
