__d(
  "WAWebNonMmFeedbackTelemetry",
  [
    "WALogger",
    "WAWebMsgCollection",
    "WAWebNonMmFeedbackGating",
    "WAWebNonMmFeedbackQbmSink",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        undoneRatings: new WeakSet(),
        sink: o("WAWebNonMmFeedbackQbmSink").logNonMmFeedbackEventToQbm,
      };
    function u(e) {
      s = e == null ? null : { sink: e, undoneRatings: new WeakSet() };
    }
    function c(e) {
      var t = s;
      t != null && m(t, e, e.polarity);
    }
    function d(e) {
      var t = s;
      t == null ||
        t.undoneRatings.has(e) ||
        (t.undoneRatings.add(e),
        m(
          t,
          e,
          e.polarity === "interested"
            ? "undo_interested"
            : "undo_not_interested",
        ));
    }
    function m(t, n, a) {
      var i = t.sink;
      if (o("WAWebNonMmFeedbackGating").isNonMmFeedbackLoggingEnabled()) {
        var l = o("WAWebMsgCollection").MsgCollection.get(n.msgKey);
        if (l != null)
          try {
            i({ action: a, entryPoint: n.entryPoint, msg: l });
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[non-mm-feedback] telemetry sink failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("non-mm-feedback-telemetry-sink-failed");
          }
      }
    }
    ((l.installNonMmFeedbackTelemetrySink = u),
      (l.logNonMmFeedbackRated = c),
      (l.logNonMmFeedbackUndone = d));
  },
  98,
);
