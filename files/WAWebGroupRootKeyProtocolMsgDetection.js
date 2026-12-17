__d(
  "WAWebGroupRootKeyProtocolMsgDetection",
  ["JSResourceForInteraction", "WAWebProtobufsE2E.pb"],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebGroupRootKeyAppdataValidation",
      ).__setRef("WAWebGroupRootKeyProtocolMsgDetection"),
      s = new Set([
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_SHARE,
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_REQUEST,
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION,
      ]),
      u = new Set([
        "$$unknownFieldCount",
        "groupRootKeyShare",
        "messageContextInfo",
        "protocolMessage",
      ]);
    function c(e) {
      var t = e.protocolMessage,
        n = t != null ? s.has(t.type) : e.groupRootKeyShare != null;
      return (
        n &&
        Object.entries(e).every(function (e) {
          var t = e[0],
            n = e[1];
          return n == null || u.has(t);
        })
      );
    }
    ((l.groupRootKeyAppdataValidation = e), (l.isGroupRootKeyProtocolMsg = c));
  },
  98,
);
