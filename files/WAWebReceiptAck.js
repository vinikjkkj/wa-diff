__d(
  "WAWebReceiptAck",
  ["WAWap", "WAWebCommsWapMd", "WAWebSelfLidReceiptUtils", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.ackString,
        n = e.from,
        a = e.participant,
        i = e.stanzaId,
        l = a != null && a !== n ? a : null;
      return (
        l != null &&
          !o("WAWebSelfLidReceiptUtils").isPnUserWid(n) &&
          r("justknobx")._("1626") &&
          (l = o("WAWebSelfLidReceiptUtils").resolveSelfLidDeviceWid(l)),
        o("WAWap").wap("ack", {
          to: o("WAWebCommsWapMd").JID(n),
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
