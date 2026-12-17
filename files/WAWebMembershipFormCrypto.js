__d(
  "WAWebMembershipFormCrypto",
  [
    "WACryptoAesGcm",
    "WACryptoHmac",
    "WACryptoPrimitives",
    "WACryptoSha256",
    "WAEncodeString",
    "WAKemModule",
    "WALogger",
    "WATypedArraysConcat",
    "WAWebGroupRootKeyCrypto",
    "WAWebProtobufsGroupEncKey.pb",
    "decodeProtobuf",
    "encodeProtobuf",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 1,
      u = 3,
      c = 16,
      d = "group_membership_form_v1",
      m = "group_membership_form_reporting_v1",
      p = "group_root_key_membership_form_x25519_v1",
      _ = "group_root_key_ml_kem_v1",
      f = 32,
      g = 12,
      h = 16;
    async function y(e) {
      var t = o("WAWebGroupRootKeyCrypto").x25519KeyPairFromSeed(
          await o("WAWebGroupRootKeyCrypto").deriveFromRootKey(
            e,
            p,
            o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES,
          ),
        ),
        n = null;
      try {
        n = await o("WAWebGroupRootKeyCrypto").deriveFromRootKey(
          e,
          _,
          o("WAKemModule").KYBER_KEYPAIR_SEED_BYTES,
        );
        var r = await o("WAKemModule").generateKeyPairFromSeed(n);
        return {
          kemPublicKey: r.publicKey,
          kemSecretKey: r.secretKey,
          dhPublicKey: t.publicKey,
          dhPrivateKey: t.privateKey,
        };
      } catch (e) {
        throw (t.privateKey.fill(0), e);
      } finally {
        var a;
        (a = n) == null || a.fill(0);
      }
    }
    async function C(e) {
      var t = await y(e);
      return (
        b(t),
        { kemPublicKey: t.kemPublicKey, dhPublicKey: t.dhPublicKey }
      );
    }
    function b(e) {
      (e.kemSecretKey.fill(0), e.dhPrivateKey.fill(0));
    }
    async function v(e, t) {
      A(t);
      var n = new Uint8Array(4);
      return (
        new DataView(n.buffer).setUint32(0, t, !1),
        new Uint8Array(
          await o("WACryptoSha256").sha256(
            o("WATypedArraysConcat").concatTypedArrays(Uint8Array, [
              e.kemPublicKey,
              e.dhPublicKey,
              n,
            ]),
          ),
        )
      );
    }
    function S(e) {
      return o("encodeProtobuf")
        .encodeProtobuf(
          o("WAWebProtobufsGroupEncKey.pb").MembershipFormPublicKeysSpec,
          { mlKemPublicKey: e.kemPublicKey, x25519PublicKey: e.dhPublicKey },
        )
        .readByteArrayView();
    }
    function R(e) {
      var t;
      try {
        t = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsGroupEncKey.pb").MembershipFormPublicKeysSpec,
          e,
        );
      } catch (e) {
        return (F("public_keys_decode", e), null);
      }
      var n = t,
        r = n.mlKemPublicKey,
        a = n.x25519PublicKey;
      return r == null ||
        a == null ||
        r.byteLength !== o("WAKemModule").KYBER_PUBLIC_KEY_BYTES ||
        a.byteLength !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES
        ? null
        : { kemPublicKey: new Uint8Array(r), dhPublicKey: new Uint8Array(a) };
    }
    async function L(e, t) {
      var n = R(t);
      if (n == null) return !1;
      var r = await C(e);
      return (
        o("WAWebGroupRootKeyCrypto").constantTimeEqual(
          r.kemPublicKey,
          n.kemPublicKey,
        ) &&
        o("WAWebGroupRootKeyCrypto").constantTimeEqual(
          r.dhPublicKey,
          n.dhPublicKey,
        )
      );
    }
    async function E(e) {
      var t = e.answersData,
        n = e.binding,
        r = e.identityKeyPair,
        a = e.publicKeys;
      if (
        r.publicKey.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES ||
        a.kemPublicKey.length !== o("WAKemModule").KYBER_PUBLIC_KEY_BYTES ||
        a.dhPublicKey.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES
      )
        return { type: "failure", stage: "public_key_validation" };
      var i;
      try {
        i = await o("WAKemModule").encapsulate(a.kemPublicKey);
      } catch (e) {
        return (
          F("key_encapsulation", e),
          { type: "failure", stage: "key_encapsulation" }
        );
      }
      var l;
      try {
        l = await M(w(r.privateKey, a.dhPublicKey), i.sharedSecret);
      } catch (e) {
        return (
          F("identity_dh", e),
          { type: "failure", stage: "public_key_validation" }
        );
      }
      if (l == null)
        return (
          i.sharedSecret.fill(0),
          { type: "failure", stage: "public_key_validation" }
        );
      var s;
      try {
        s = await x({
          identityPublicKey: r.publicKey,
          identitySecret: l,
          kemCiphertext: i.ciphertext,
          kemSharedSecret: i.sharedSecret,
          publicKeys: a,
        });
      } catch (e) {
        return (
          F("answer_key_derivation", e),
          { type: "failure", stage: "payload_encryption" }
        );
      }
      try {
        return await I({
          answersData: t,
          binding: n,
          identityPublicKey: r.publicKey,
          kemCiphertext: i.ciphertext,
          keys: s,
        });
      } catch (e) {
        return (
          F("answers_sealing", e),
          { type: "failure", stage: "payload_encryption" }
        );
      } finally {
        (s.encKey.fill(0), s.reportingTokenKey.fill(0));
      }
    }
    async function k(e) {
      var t = e.binding,
        n = e.encryptedPayload,
        r = e.keyPairs,
        o = e.reportingToken,
        a = e.reportingTokenVersion,
        i = e.shouldDropAnswersOnInvalidReportingToken,
        l =
          i === void 0
            ? function () {
                return !0;
              }
            : i;
      if ((a !== s && a !== u) || o.length !== c)
        return { type: "invalid_token" };
      var d = $(n);
      if (d == null) return { type: "invalid_payload" };
      var m;
      try {
        m = await D(r, d);
      } catch (e) {
        return (F("admin_key_derivation", e), { type: "crypto_failure" });
      }
      if (m == null) return { type: "crypto_failure" };
      try {
        return await T({
          binding: t,
          keys: m,
          payload: d,
          reportingToken: o,
          shouldDropAnswersOnInvalidReportingToken: l,
        });
      } finally {
        m.encKey.fill(0);
      }
    }
    async function I(e) {
      var t = e.answersData,
        n = e.binding,
        r = e.identityPublicKey,
        a = e.kemCiphertext,
        i = e.keys,
        l = o("WACryptoPrimitives").randomBytes(g),
        s = await Promise.all([
          o("WACryptoAesGcm").gcmEncrypt(i.encKey, l, t, P(i.contentId, n)),
          N(i.reportingTokenKey, t),
        ]),
        c = s[0],
        d = s[1],
        m = o("encodeProtobuf")
          .encodeProtobuf(
            o("WAWebProtobufsGroupEncKey.pb").EncryptedJoinRequestPayloadSpec,
            {
              encryptedAnswers: c,
              encIv: l,
              signalIdentityPublicKey: r,
              kemCiphertext: a,
            },
          )
          .readByteArrayView();
      return {
        type: "success",
        encryptedPayload: m,
        reportingToken: d,
        reportingTokenVersion: u,
      };
    }
    async function T(e) {
      var t = e.binding,
        n = e.keys,
        r = e.payload,
        a = e.reportingToken,
        i = e.shouldDropAnswersOnInvalidReportingToken,
        l;
      try {
        l = new Uint8Array(
          await o("WACryptoAesGcm").gcmDecrypt(
            n.encKey,
            r.iv,
            r.encryptedAnswers,
            P(n.contentId, t),
          ),
        );
      } catch (e) {
        return (
          F("answers_opening", e),
          n.reportingTokenKey.fill(0),
          { type: "crypto_failure" }
        );
      }
      var s;
      try {
        var u = await N(n.reportingTokenKey, l);
        if (
          ((s = o("WAWebGroupRootKeyCrypto").constantTimeEqual(u, a)),
          !s && i())
        )
          return (
            l.fill(0),
            n.reportingTokenKey.fill(0),
            { type: "invalid_token" }
          );
      } catch (e) {
        return (
          F("reporting_token", e),
          l.fill(0),
          n.reportingTokenKey.fill(0),
          { type: "crypto_failure" }
        );
      }
      return {
        type: "success",
        answersData: l,
        reportingTokenKey: n.reportingTokenKey,
        reportingTokenVerified: s,
        identityPublicKey: r.identityPublicKey,
      };
    }
    async function D(e, t) {
      var n;
      try {
        n = await o("WAKemModule").decapsulate(t.kemCiphertext, e.kemSecretKey);
      } catch (e) {
        return (F("key_decapsulation", e), null);
      }
      var r = await M(w(e.dhPrivateKey, t.identityPublicKey), n);
      return r == null
        ? (n.fill(0), null)
        : x({
            identityPublicKey: t.identityPublicKey,
            identitySecret: r,
            kemCiphertext: t.kemCiphertext,
            kemSharedSecret: n,
            publicKeys: e,
          });
    }
    async function x(e) {
      var t = e.identityPublicKey,
        n = e.identitySecret,
        r = e.kemCiphertext,
        a = e.kemSharedSecret,
        i = e.publicKeys,
        l = null;
      try {
        l = o("WATypedArraysConcat").concatTypedArrays(Uint8Array, [a, n]);
        var s = await o("WAWebGroupRootKeyCrypto").hkdfSha256(
            l,
            o("WATypedArraysConcat").concatTypedArrays(Uint8Array, [
              o("WAEncodeString").toUtf8(d),
              i.kemPublicKey,
              i.dhPublicKey,
              t,
              r,
            ]),
            f,
          ),
          u = new Uint8Array(await M(o("WACryptoSha256").sha256(r), s)),
          c = await M(
            o("WAWebGroupRootKeyCrypto").hkdfSha256(
              s,
              o("WATypedArraysConcat").concatTypedArrays(Uint8Array, [
                o("WAEncodeString").toUtf8(m),
                u,
              ]),
              f,
            ),
            s,
          );
        return { contentId: u, encKey: s, reportingTokenKey: c };
      } finally {
        var p;
        ((p = l) == null || p.fill(0), a.fill(0), n.fill(0));
      }
    }
    function $(e) {
      var t;
      try {
        t = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsGroupEncKey.pb").EncryptedJoinRequestPayloadSpec,
          e,
        );
      } catch (e) {
        return (F("payload_decode", e), null);
      }
      var n = t,
        r = n.encIv,
        a = n.encryptedAnswers,
        i = n.kemCiphertext,
        l = n.signalIdentityPublicKey;
      return a == null ||
        r == null ||
        l == null ||
        i == null ||
        a.byteLength < h ||
        r.byteLength !== g ||
        l.byteLength !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES ||
        i.byteLength !== o("WAKemModule").KYBER_CIPHERTEXT_BYTES
        ? null
        : {
            encryptedAnswers: new Uint8Array(a),
            iv: new Uint8Array(r),
            identityPublicKey: new Uint8Array(l),
            kemCiphertext: new Uint8Array(i),
          };
    }
    function P(e, t) {
      var n = t.groupWid,
        r = t.requestorLid;
      return o("WATypedArraysConcat").concatTypedArrays(Uint8Array, [
        e,
        o("WAEncodeString").toUtf8(n.toString()),
        new Uint8Array([0]),
        o("WAEncodeString").toUtf8(r.toString()),
      ]);
    }
    async function N(e, t) {
      return new Uint8Array(await o("WACryptoHmac").hmacSha256(e, t, c));
    }
    async function M(e, t) {
      try {
        return await e;
      } catch (e) {
        throw (t.fill(0), e);
      }
    }
    async function w(e, t) {
      if (
        e.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES ||
        t.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES
      )
        return null;
      var n = await o("WACryptoPrimitives").scalarMultAsync(e, t);
      return o("WAWebGroupRootKeyCrypto").constantTimeEqual(
        n,
        new Uint8Array(o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES),
      )
        ? null
        : n;
    }
    function A(e) {
      if (!o("WAWebGroupRootKeyCrypto").isValidKeyId(e))
        throw r("err")("GroupRootKey: invalid key id " + e);
    }
    function F(t, n) {
      var r = n instanceof Error ? n.constructor.name : "unknown";
      o("WALogger")
        .ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[GMF] membership form crypto failed at ",
              ": ",
              "",
            ])),
          t,
          r,
        )
        .sendLogs("gmf-crypto-step-failed", { sampling: 0.01 });
    }
    ((l.MEMBERSHIP_FORM_REPORTING_TOKEN_VERSION = u),
      (l.MEMBERSHIP_FORM_REPORTING_TOKEN_BYTES = c),
      (l.deriveMembershipFormKeyPairs = y),
      (l.deriveMembershipFormPublicKeys = C),
      (l.wipeMembershipFormKeyPairs = b),
      (l.computeKeyFingerprint = v),
      (l.encodeMembershipFormPublicKeys = S),
      (l.decodeMembershipFormPublicKeys = R),
      (l.matchesMembershipFormPublicKeys = L),
      (l.encryptMembershipFormAnswersWithKeys = E),
      (l.decryptMembershipFormAnswersWithKeys = k));
  },
  98,
);
