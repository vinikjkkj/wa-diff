__d(
  "WAWebReceiptAck",
  [
    "WAWap",
    "WAWebCommsWapMd",
    "WAWebSelfLidReceiptUtils",
    "WAWebUserUtils",
    "cr:35113",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.ackString,
        r = e.from,
        a = e.participant,
        i = e.stanzaId,
        l = a != null && a !== r ? a : null;
      return (
        l != null &&
          !o("WAWebSelfLidReceiptUtils").isPnUserWid(r) &&
          (l = o("WAWebSelfLidReceiptUtils").resolveSelfLidDeviceWid(l)),
        l != null && l !== a
          ? n("cr:35113") == null ||
            n("cr:35113").incr("web.receipt_ack.self_participant.converted")
          : l != null &&
            o("WAWebUserUtils").isMePnUser(l) &&
            (o("WAWebSelfLidReceiptUtils").isPnUserWid(r)
              ? n("cr:35113") == null ||
                n("cr:35113").incr(
                  "web.receipt_ack.self_participant.skipped_pn_from",
                )
              : n("cr:35113") == null ||
                n("cr:35113").incr(
                  "web.receipt_ack.self_participant.unconverted",
                )),
        o("WAWap").wap("ack", {
          to: o("WAWebCommsWapMd").JID(r),
          id: o("WAWap").CUSTOM_STRING(i),
          class: "receipt",
          type: o("WAWap").MAYBE_CUSTOM_STRING(t),
          participant:
            l != null
              ? o("WAWebCommsWapMd").DEVICE_JID(l)
              : o("WAWap").DROP_ATTR,
        })
      );
    }
    l.buildReceiptAck = e;
  },
  98,
);
