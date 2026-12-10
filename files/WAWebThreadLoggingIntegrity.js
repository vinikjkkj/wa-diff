__d(
  "WAWebThreadLoggingIntegrity",
  [
    "WALogger",
    "WAWebThreadLoggingFalco",
    "WamThreadInteractionDataIntegrityFalcoEvent",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      try {
        await Promise.all(t.map(u));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "ctlv2: error uploading Integrity Falco event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("thread-logging-integrity-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataIntegrityFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t = e.threadDs,
        n = e.threadId;
      return { thread_ds: t, thread_id: n };
    }
    l.logThreadInteractionIntegrityEvents = s;
  },
  98,
);
