__d(
  "WAWebNonMmFeedbackOffer",
  [
    "WAWebMsgGetters",
    "WAWebNonMmFeedbackEligibility",
    "WAWebNonMmFeedbackGating",
    "WAWebNonMmFeedbackInlineTarget",
    "WAWebNonMmFeedbackState",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map();
    function s(e) {
      return (
        o("WAWebNonMmFeedbackEligibility").isEligibleNonMmFeedback(e) &&
        o("WAWebNonMmFeedbackGating").isNonMmFeedbackPrereqEnabled() &&
        o("WAWebNonMmFeedbackState").getNonMmFeedbackPolarity(e) == null &&
        o("WAWebNonMmFeedbackGating").readNonMmFeedbackUiEnabledWithExposure()
      );
    }
    function u(t) {
      if (
        !o("WAWebNonMmFeedbackEligibility").isEligibleNonMmFeedback(t) ||
        !o("WAWebNonMmFeedbackGating").isNonMmFeedbackPrereqEnabled() ||
        !o("WAWebNonMmFeedbackInlineTarget").isNonMmFeedbackInlineTarget(t) ||
        o("WAWebNonMmFeedbackState").getNonMmFeedbackPolarity(t) != null
      )
        return !1;
      var n = o("WAWebMsgGetters").getId(t),
        r = n.remote.toString(),
        a = n.toString(),
        i = e.get(r);
      if (i != null && i.msgKey === a) return i.decision;
      var l = o(
        "WAWebNonMmFeedbackGating",
      ).readNonMmFeedbackUiEnabledWithExposure();
      return (e.set(r, { decision: l, msgKey: a }), l);
    }
    ((l.shouldOfferNonMmFeedbackInMenu = s),
      (l.shouldOfferNonMmFeedbackInline = u));
  },
  98,
);
