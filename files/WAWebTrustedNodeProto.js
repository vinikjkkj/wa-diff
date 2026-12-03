__d(
  "WAWebTrustedNodeProto",
  ["WAProtoConst", "WAWebProtobufsAttestPolicy.pb", "decodeProtobuf", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {},
      u = {},
      c = {};
    ((s.name = "AttestPolicy$NodeIdentity"),
      (s.internalSpec = {
        nodeIdentityType: [1, (e = o("WAProtoConst")).TYPES.INT32],
        nodeIdentity: [2, e.TYPES.BYTES],
      }),
      (u.name = "AttestPolicy$NodeToken"),
      (u.internalSpec = { nodeToken: [1, e.TYPES.BYTES] }),
      (c.name = "AttestPolicy$TrustedNode"),
      (c.internalSpec = {
        nodeServiceName: [1, e.TYPES.STRING],
        nodeIdentity: [2, e.TYPES.MESSAGE, s],
        nodeToken: [3, e.TYPES.MESSAGE, u],
      }));
    function d(e) {
      var t,
        n = o("decodeProtobuf").decodeProtobuf(c, e),
        a = (t = n.nodeToken) == null ? void 0 : t.nodeToken;
      if (a == null || a.byteLength === 0)
        throw r("err")("TrustedNode: missing node_token");
      return {
        chipId: m(n.nodeIdentity),
        nodeToken: new Uint8Array(a),
        serializedTrustedNode: e,
      };
    }
    function m(e) {
      var t,
        n = e == null ? void 0 : e.nodeIdentity;
      if (n == null || n.byteLength === 0) return null;
      var r =
        (t = e == null ? void 0 : e.nodeIdentityType) != null
          ? t
          : o("WAWebProtobufsAttestPolicy.pb").NodeIdentityType
              .NODE_IDENTITY_TYPE_UNKNOWN;
      return r !==
        o("WAWebProtobufsAttestPolicy.pb").NodeIdentityType
          .NODE_IDENTITY_TYPE_UNKNOWN &&
        r !==
          o("WAWebProtobufsAttestPolicy.pb").NodeIdentityType
            .NODE_IDENTITY_TYPE_CHIP_ID
        ? null
        : new Uint8Array(n);
    }
    l.parseTrustedNode = d;
  },
  98,
);
