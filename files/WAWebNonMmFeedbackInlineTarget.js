__d(
  "WAWebNonMmFeedbackInlineTarget",
  ["WAWebFrontendMsgGetters", "WAWebNonMmFeedbackEligibility"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t;
      if (!o("WAWebNonMmFeedbackEligibility").isEligibleNonMmFeedback(e))
        return !1;
      var n =
        (t = o("WAWebFrontendMsgGetters").getMaybeChat(e)) == null
          ? void 0
          : t.msgs.last();
      return n != null && e.id.equals(n.id);
    }
    l.isNonMmFeedbackInlineTarget = e;
  },
  98,
);
