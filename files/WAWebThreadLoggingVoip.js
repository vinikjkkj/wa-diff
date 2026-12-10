__d(
  "WAWebThreadLoggingVoip",
  [
    "WALogger",
    "WAWebThreadLoggingFalco",
    "WamThreadInteractionDataVoipFalcoEvent",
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
                "ctlv2: error uploading Voip Falco event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("thread-logging-voip-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataVoipFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t = e.event,
        n = e.threadDs,
        r = e.threadId;
      return {
        thread_ds: n,
        thread_id: r,
        call_offers_received: t.callOffersReceived,
        call_offers_sent: t.callOffersSent,
        total_call_duration: t.totalCallDuration,
      };
    }
    l.logThreadInteractionVoipEvents = s;
  },
  98,
);
