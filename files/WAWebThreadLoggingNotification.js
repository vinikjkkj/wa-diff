__d(
  "WAWebThreadLoggingNotification",
  [
    "WALogger",
    "WAWebThreadLoggingFalco",
    "WamThreadInteractionDataNotificationFalcoEvent",
    "err",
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
                "ctlv2: error uploading Notification Falco event",
              ])),
          )
          .catching(t instanceof Error ? t : r("err")(String(t)))
          .sendLogs("thread-logging-notification-upload-failure");
      }
    }
    function u(e) {
      var t = c(e);
      return o("WAWebThreadLoggingFalco").logThreadInteractionFalcoEvent(
        r("WamThreadInteractionDataNotificationFalcoEvent"),
        function () {
          return t;
        },
      );
    }
    function c(e) {
      var t = e.event,
        n = e.threadDs,
        r = e.threadId,
        o = t.contactInfo;
      return { thread_ds: n, thread_id: r, is_a_group: o.isAGroup };
    }
    l.logThreadInteractionNotificationEvents = s;
  },
  98,
);
