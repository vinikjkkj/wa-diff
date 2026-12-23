__d(
  "WAWebNonMmFeedbackNotInterestedDialogOpener",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebNonMmFeedbackDialogRequestGuard",
    "WAWebNonMmFeedbackState",
    "WAWebNonMmFeedbackTelemetry",
    "WAWebNoop",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebNonMmFeedbackNotInterestedDialog.react",
        )
          .__setRef("WAWebNonMmFeedbackNotInterestedDialogOpener")
          .load();
      }, "WAWebNonMmFeedbackNotInterestedDialog");
    async function c(e, t) {
      var n = e.active === !0,
        a = o("WDSDialogBridge").captureWDSDialogRequestCheckpoint(),
        i = o("WAWebNonMmFeedbackDialogRequestGuard").watchForModalRequests(),
        l;
      try {
        l = await u();
      } catch (e) {
        (i(), o("WAWebNonMmFeedbackState").undoNonMmFeedback(t));
        return;
      }
      var c = n && e.active !== !0;
      if (!i() || !a() || c) {
        o("WAWebNonMmFeedbackState").undoNonMmFeedback(t);
        return;
      }
      (o("WDSDialogBridge").openWDSDialogWithLifetime(
        s.jsx(l, { chat: e, rating: t }),
        r("WAWebNoop"),
        d(t),
      ),
        o("WAWebNonMmFeedbackTelemetry").logNonMmFeedbackRated(t));
    }
    function d(e) {
      var t = e.msgKey.id;
      for (var n of document.querySelectorAll("[data-id]"))
        if (
          n instanceof HTMLElement &&
          n.dataset.id === t &&
          n.getAttribute("tabindex") === "-1"
        )
          return n;
      return null;
    }
    l.openNonMmFeedbackNotInterestedDialog = c;
  },
  98,
);
