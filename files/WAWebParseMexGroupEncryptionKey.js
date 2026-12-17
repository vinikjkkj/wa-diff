__d(
  "WAWebParseMexGroupEncryptionKey",
  ["WABase64", "WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 2147483647,
      u = /^\d{1,15}$/;
    function c(t) {
      if (t === void 0) return null;
      var n = d(t);
      return (
        t != null &&
          n == null &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-root-key] read a malformed server group key as no key",
                ])),
            )
            .sendLogs("group-root-key-malformed-server-key", {
              sampling: 0.01,
            }),
        { groupEncryptionKey: n }
      );
    }
    function d(e) {
      var t = e == null ? void 0 : e.key_id,
        n = e == null ? void 0 : e.public_key_payload;
      if (
        t == null ||
        n == null ||
        n === "" ||
        !Number.isInteger(t) ||
        t < 0 ||
        t > s
      )
        return null;
      var r;
      try {
        r = new Uint8Array(o("WABase64").decodeB64(n));
      } catch (e) {
        return null;
      }
      return {
        keyId: t,
        publicKeyPayload: r,
        keyUpdateTime: m(e == null ? void 0 : e.key_update_time),
      };
    }
    function m(e) {
      return e == null || !u.test(e) ? null : Number(e);
    }
    ((l.parseMexServerGroupKey = c), (l.parseMexGroupEncryptionKeyData = d));
  },
  98,
);
