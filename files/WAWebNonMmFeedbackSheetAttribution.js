__d(
  "WAWebNonMmFeedbackSheetAttribution",
  [
    "WAWebFrontendContactGetters",
    "WAWebMsgCollection",
    "WAWebMuteGetters",
    "WAWebNonMmFeedbackGating",
    "WAWebNonMmFeedbackState",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var r = !1;
      return function () {
        if (r) return null;
        r = !0;
        var o = s(e, t);
        if (o == null || u(t, n)) return null;
        var a = !1;
        return function (n) {
          return a
            ? null
            : ((a = !0),
              n
                ? s(e, t) !== o
                  ? null
                  : {
                      targetMsg: o,
                      threadActionEntryPoint: "NON_MM_FEEDBACK_SHEET",
                    }
                : ((r = !1), null));
        };
      };
    }
    function s(e, t) {
      if (
        !o("WAWebNonMmFeedbackGating").isNonMmFeedbackLoggingEnabled() ||
        !o("WAWebNonMmFeedbackState").isNonMmFeedbackRatingCurrent(e)
      )
        return null;
      var n = o("WAWebMsgCollection").MsgCollection.get(e.msgKey);
      return n != null && n.id.remote.equals(t.id) ? n : null;
    }
    function u(e, t) {
      return t === "mute"
        ? e.mute.promises.mute != null ||
            o("WAWebMuteGetters").getIsMuted(e.mute)
        : t === "block"
          ? o("WAWebFrontendContactGetters").getIsContactBlocked(e.contact)
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })();
    }
    l.createNonMmFeedbackSheetAttribution = e;
  },
  98,
);
