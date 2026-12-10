__d(
  "WAWebShortcakeLinkingAlgorithm",
  [
    "WAArrayBufferUtils",
    "WAByteArray",
    "WACryptoAesGcm",
    "WACryptoHkdf",
    "WACryptoSha256",
    "WAWebAltDeviceLinkingBase32Encode",
    "WAWebCryptoCurve25519",
    "WAWebProtobufsCompanionReg.pb",
    "decodeProtobuf",
    "encodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = 5,
      u = 12,
      c = 32,
      d = "Pairing Information Encryption Key",
      m = "WA Shortcake PQ Pairing Information Encryption Key",
      p = 32;
    async function _(t, n) {
      var r = await o("WAWebCryptoCurve25519").keyPair(),
        a = new Uint8Array(e);
      self.crypto.getRandomValues(a);
      var i = o("encodeProtobuf")
          .encodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").CompanionEphemeralIdentitySpec,
            { publicKey: r.pubKey, deviceType: n, ref: t },
          )
          .readBuffer(),
        l = await h(i, a),
        s = o("encodeProtobuf")
          .encodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").ProloguePayloadSpec,
            { companionEphemeralIdentity: i, commitment: { hash: l } },
          )
          .readBuffer();
      return {
        keypair: r,
        companionNonce: a,
        companionEphemeralIdentityBytes: i,
        companionCommitmentHash: l,
        prologuePayloadBytes: s,
      };
    }
    async function f(t, n, r, a) {
      var i, l, s;
      r === "dual" &&
        ((l = await o("WAWebCryptoCurve25519").keyPair()),
        (s = new Uint8Array(e)),
        self.crypto.getRandomValues(s));
      var u = o("encodeProtobuf")
          .encodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").CompanionEphemeralIdentitySpec,
            {
              publicKey: (i = l) == null ? void 0 : i.pubKey,
              deviceType: n,
              ref: t,
              offeredSuite: o("WAWebProtobufsCompanionReg.pb").ShortcakeSuite
                .XWING,
            },
          )
          .readBuffer(),
        c = s == null ? void 0 : { hash: await h(u, s) },
        d = a(new Uint8Array(u)),
        m = o("encodeProtobuf")
          .encodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").ProloguePayloadSpec,
            {
              companionEphemeralIdentity: u,
              commitment: c,
              shortcakeMessage1: d,
            },
          )
          .readBuffer();
      return {
        keypair: l,
        companionNonce: s,
        companionEphemeralIdentityBytes: u,
        prologuePayloadBytes: m,
      };
    }
    function g(e) {
      var t, n;
      try {
        ((t = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsCompanionReg.pb").PrimaryPayloadSpec,
          e,
        )),
          (n = o("decodeProtobuf").decodeProtobuf(
            o("WAWebProtobufsCompanionReg.pb").PrimaryEphemeralIdentitySpec,
            e,
          )));
      } catch (e) {
        return "invalid";
      }
      var r = t.primaryEphemeralIdentity != null && t.shortcakeMessage2 != null,
        a = t.primaryEphemeralIdentity == null && t.shortcakeMessage2 == null,
        i = n.publicKey != null && n.nonce != null,
        l = n.publicKey == null && n.nonce == null;
      return r && l ? "pq" : i && a ? "classic" : "invalid";
    }
    async function h(e, t) {
      var n = o("WAArrayBufferUtils").concatBuffers([
        e,
        o("WAByteArray").uint8ArrayToBuffer(t),
      ]);
      return o("WACryptoSha256").sha256(n);
    }
    async function y(e, t) {
      var n = t.nonce,
        o = t.publicKey;
      if (o == null || o.byteLength !== 32)
        throw r("err")(
          "Shortcake: PrimaryEphemeralIdentity.publicKey must be 32 bytes",
        );
      if (n == null || n.byteLength !== 32)
        throw r("err")(
          "Shortcake: PrimaryEphemeralIdentity.nonce must be 32 bytes",
        );
      return C(e, new Uint8Array(o), new Uint8Array(n));
    }
    async function C(e, t, n) {
      for (
        var r = o("WAArrayBufferUtils").concatBuffers([
            o("WAByteArray").uint8ArrayToBuffer(e),
            o("WAByteArray").uint8ArrayToBuffer(t),
          ]),
          a = new Uint8Array(await o("WACryptoSha256").sha256(r)),
          i = new Uint8Array(s),
          l = 0;
        l < s;
        l++
      )
        i[l] = n[l] ^ a[l];
      return o("WAWebAltDeviceLinkingBase32Encode").bytesToCrockford(i);
    }
    function b(e) {
      return o("WAWebAltDeviceLinkingBase32Encode").bytesToCrockford(
        e.slice(0, s),
      );
    }
    async function v(e) {
      var t = e.companionEphemeralPrivateKey,
        n = e.deviceType,
        r = e.primaryPublicKey,
        a = e.ref,
        i = await o("WAWebCryptoCurve25519").sharedSecret(r, t),
        l = new TextEncoder().encode(
          "Companion Pairing " + String(n) + " with ref " + a,
        );
      return o("WACryptoHkdf").extractWithSaltAndExpand(i, l, d, c);
    }
    async function S(e, t) {
      return o("WACryptoHkdf").extractWithSaltAndExpand(
        e,
        t != null ? t : new Uint8Array(p),
        m,
        c,
      );
    }
    async function R(e, t) {
      var n = new Uint8Array(u);
      return (self.crypto.getRandomValues(n), L(e, t, n));
    }
    async function L(e, t, n) {
      var r = await o("WACryptoAesGcm").gcmEncrypt(t, n, e);
      return {
        encryptedPayload: r,
        iv: o("WAByteArray").uint8ArrayToBuffer(n),
      };
    }
    ((l.generateCompanionEphemeralKeypair = _),
      (l.generateCompanionPqPrologue = f),
      (l.classifyPrimaryReply = g),
      (l.generateCompanionCommitment = h),
      (l.deriveVerificationCode = y),
      (l.deriveVerificationCodeInternal = C),
      (l.derivePqVerificationCode = b),
      (l.deriveEncryptionKey = v),
      (l.derivePqEncryptionKey = S),
      (l.encryptPairingRequest = R),
      (l.encryptPairingRequestInternal = L));
  },
  98,
);
