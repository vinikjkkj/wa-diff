__d(
  "WAWebReceiptAck",
  [
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebSelfLidReceiptUtils",
    "WAWebUserUtils",
    "cr:35113",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.ackString,
        a = e.from,
        i = e.participant,
        l = e.stanzaId,
        s = i != null && i !== a ? i : null;
      return (
        s != null &&
          !o("WAWebSelfLidReceiptUtils").isPnUserWid(a) &&
          r("justknobx")._("1626") &&
          (s = o("WAWebSelfLidReceiptUtils").resolveSelfLidDeviceWid(s)),
        s != null && s !== i
          ? n("cr:35113") == null ||
            n("cr:35113").incr("web.receipt_ack.self_participant.converted")
          : s != null &&
            o("WAWebUserUtils").isMePnUser(s) &&
            (o("WAWebSelfLidReceiptUtils").isPnUserWid(a)
              ? n("cr:35113") == null ||
                n("cr:35113").incr(
                  "web.receipt_ack.self_participant.skipped_pn_from",
                )
              : n("cr:35113") == null ||
                n("cr:35113").incr(
                  "web.receipt_ack.self_participant.unconverted",
                )),
        o("WAWap").wap("ack", {
          to: o("WAWebCommsWapMd").JID(a),
          id: o("WAWap").CUSTOM_STRING(l),
          class: "receipt",
          type: o("WAWap").MAYBE_CUSTOM_STRING(t),
          participant:
            s != null
              ? o("WAWebCommsWapMd").DEVICE_JID(s)
              : o("WAWap").DROP_ATTR,
        })
      );
    }
    l.buildReceiptAck = e;
  },
  98,
);
