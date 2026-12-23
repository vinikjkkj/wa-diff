__d(
  "WAWebNonMmFeedbackQbmSink",
  ["WAWebChatCollection", "WAWebQbmThreadLevelActionLogEventLazy"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.msg,
        n = o("WAWebChatCollection").ChatCollection.get(t.id.remote);
      n != null &&
        o("WAWebQbmThreadLevelActionLogEventLazy").logQbmThreadLevelAction(
          babelHelpers.extends({ chat: n, targetMsg: t }, s(e)),
        );
    }
    function s(e) {
      var t = e.action,
        n = e.entryPoint;
      return {
        threadActionEntryPoint:
          n === "inline"
            ? "NON_MM_FEEDBACK_THUMBS"
            : n === "message_menu"
              ? "NON_MM_FEEDBACK_LONG_PRESS"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      n,
                  );
                })(),
        threadLevelAction:
          t === "interested"
            ? "INTERESTED"
            : t === "not_interested"
              ? "NOT_INTERESTED"
              : t === "undo_interested"
                ? "UNDO_INTERESTED"
                : t === "undo_not_interested"
                  ? "UNDO_NOT_INTERESTED"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          t,
                      );
                    })(),
      };
    }
    l.logNonMmFeedbackEventToQbm = e;
  },
  98,
);
