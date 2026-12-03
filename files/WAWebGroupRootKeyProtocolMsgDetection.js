__d(
  "WAWebGroupRootKeyProtocolMsgDetection",
  ["WAWebProtobufsE2E.pb"],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_SHARE,
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .GROUP_ROOT_KEY_REQUEST,
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type
          .MEMBERSHIP_FORM_KEY_FINGERPRINT_VERIFICATION,
      ]),
      s = new Set([
        "$$unknownFieldCount",
        "groupRootKeyShare",
        "messageContextInfo",
        "protocolMessage",
      ]);
    function u(t) {
      var n = t.protocolMessage,
        r = n != null ? e.has(n.type) : t.groupRootKeyShare != null;
      return (
        r &&
        Object.entries(t).every(function (e) {
          var t = e[0],
            n = e[1];
          return n == null || s.has(t);
        })
      );
    }
    l.isGroupRootKeyProtocolMsg = u;
  },
  98,
);
