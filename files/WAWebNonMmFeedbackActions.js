__d(
  "WAWebNonMmFeedbackActions",
  [
    "WAWebFrontendMsgGetters",
    "WAWebNonMmFeedbackNotInterestedDialogOpener",
    "WAWebNonMmFeedbackState",
    "WAWebNonMmFeedbackTelemetry",
    "WAWebNonMmFeedbackToast.react",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebNonMmFeedbackState").submitNonMmFeedback(
        e,
        "interested",
        t,
      );
      n != null &&
        (o("WAWebNonMmFeedbackToast.react").openNonMmFeedbackSubmittedToast(n),
        o("WAWebNonMmFeedbackTelemetry").logNonMmFeedbackRated(n));
    }
    function s(e, t) {
      var n = o("WAWebNonMmFeedbackState").submitNonMmFeedback(
        e,
        "not_interested",
        t,
      );
      if (n != null) {
        var r = o("WAWebFrontendMsgGetters").getMaybeChat(e);
        if (r == null) {
          o("WAWebNonMmFeedbackState").undoNonMmFeedback(n);
          return;
        }
        o(
          "WAWebNonMmFeedbackNotInterestedDialogOpener",
        ).openNonMmFeedbackNotInterestedDialog(r, n);
      }
    }
    ((l.rateNonMmFeedbackInterested = e),
      (l.rateNonMmFeedbackNotInterested = s));
  },
  98,
);
