__d(
  "WAWebInternalWorkArchiveReceipt",
  [
    "WALogger",
    "WAWebAck",
    "WAWebWorkFeature",
    "WAWebWorkTransportBot",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("requireDeferred")("WAWebWorkCopyReceiptStore").__setRef(
        "WAWebInternalWorkArchiveReceipt",
      );
    function u(e) {
      return !e.from.equals(
        o("WAWebWorkTransportBot").WORK_TRANSPORT_BOT_WID,
      ) ||
        (e.ackString != null &&
          e.ackString !== o("WAWebAck").ACK_STRING.DELIVERY)
        ? null
        : !o("WAWebWorkFeature").isWorkCopyReceiptEnabled() ||
            e.ack !== o("WAWebAck").ACK.RECEIVED ||
            e.hasError === !0
          ? Promise.resolve()
          : c(e);
    }
    async function c(t) {
      var n = await s.load(),
        a = n.acknowledgeWorkCopyReceipt,
        i = new Set(
          t.externalIds.filter(function (e) {
            return e !== "";
          }),
        ),
        l = await Promise.allSettled(
          Array.from(i, function (e) {
            return a(e);
          }),
        );
      l.forEach(function (t) {
        t.status === "rejected" &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[wawo] archive receipt acknowledgement failed",
                ])),
            )
            .catching(r("getErrorSafe")(t.reason))
            .sendLogs("wawo-archive-receipt-ack-failed");
      });
    }
    l.maybeHandleWorkCopyReceipt = u;
  },
  98,
);
