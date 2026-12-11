__d(
  "WAWebTeePrekeyBundleProto",
  ["WAWebProtobufsAITee.pb", "decodeProtobuf", "encodeProtobuf", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 32,
      s = 64;
    function u(e) {
      var t = e.deviceIdentityToken,
        n = e.identifier,
        r = e.senderDeviceId,
        a = e.senderJid;
      return o("encodeProtobuf")
        .encodeProtobuf(
          o("WAWebProtobufsAITee.pb").TEEFetchPrekeyBundleRequestSpec,
          {
            identifier: n,
            identityToken: {
              deviceIdentityToken: t,
              senderDeviceId: r,
              senderJid: a.toString(),
            },
          },
        )
        .readByteArrayView();
    }
    function c(e) {
      var t = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsAITee.pb").TEEFetchPrekeyBundleResponseSpec,
          e,
        ),
        n = t.status;
      return {
        bundle: d(t),
        identifier: t.identifier,
        status: n == null ? void 0 : n,
      };
    }
    function d(t) {
      var n,
        r = t.identityKey;
      return r == null || r.byteLength === 0
        ? null
        : {
            deviceId: (n = t.deviceId) != null ? n : 0,
            identityKey: m(r, e, "identity_key"),
            registrationId: p(t.registrationId, "registration_id"),
            signedPrekeyId: p(t.signedPrekeyId, "signed_prekey_id"),
            signedPrekeyPublic: m(
              t.signedPrekeyPublic,
              e,
              "signed_prekey_public",
            ),
            signedPrekeySignature: m(
              t.signedPrekeySignature,
              s,
              "signed_prekey_signature",
            ),
          };
    }
    function m(e, t, n) {
      if (e == null || e.byteLength !== t) {
        var o;
        throw r("err")(
          "TEEFetchPrekeyBundleResponse: " +
            n +
            " is " +
            String((o = e == null ? void 0 : e.byteLength) != null ? o : 0) +
            " bytes, expected " +
            t,
        );
      }
      return new Uint8Array(e);
    }
    function p(e, t) {
      if (e == null)
        throw r("err")("TEEFetchPrekeyBundleResponse: missing " + t);
      return e;
    }
    ((l.encodeTeeFetchPrekeyBundleRequest = u),
      (l.decodeTeeFetchPrekeyBundleFrame = c));
  },
  98,
);
