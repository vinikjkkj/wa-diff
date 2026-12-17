__d(
  "WAWebMembershipFormEncryptAnswers",
  [
    "WALogger",
    "WAWebGroupRootKeyCrypto",
    "WAWebGroupRootKeyTelemetry",
    "WAWebMembershipFormCrypto",
    "WAWebMembershipFormTelemetry",
    "WAWebSignalProtocolStore",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 5;
    async function c(e) {
      var t = o("WAWebGroupRootKeyTelemetry").startTimer(),
        n = await d(e).catch(function (e) {
          throw (
            o("WAWebMembershipFormTelemetry").logMembershipFormEncryption(
              "threw",
              t,
            ),
            e
          );
        });
      return (
        o("WAWebMembershipFormTelemetry").logMembershipFormEncryption(
          n.type === "failure" ? n.stage : "success",
          t,
        ),
        n
      );
    }
    async function d(t) {
      var n = t.answersData,
        a = t.groupWid,
        i = t.membershipFormKey,
        l = t.requestorLid,
        u = o("WAWebMembershipFormCrypto").decodeMembershipFormPublicKeys(
          i.publicKey,
        );
      if (u == null || !o("WAWebGroupRootKeyCrypto").isValidKeyId(i.keyId))
        return { type: "failure", stage: "public_key_validation" };
      var c = await m().catch(function (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] reading the identity key failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("gmf-identity-key-read-failed"),
          "identity_unavailable"
        );
      });
      if (typeof c == "string") return { type: "failure", stage: c };
      try {
        var d = await o(
          "WAWebMembershipFormCrypto",
        ).encryptMembershipFormAnswersWithKeys({
          answersData: n,
          binding: { groupWid: a, requestorLid: l },
          identityKeyPair: c,
          publicKeys: u,
        });
        if (d.type === "failure") return d;
        var p;
        try {
          p = await o("WAWebMembershipFormCrypto").computeKeyFingerprint(
            u,
            i.keyId,
          );
        } catch (e) {
          return (
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[GMF] computing the form key fingerprint failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("gmf-key-fingerprint-failed"),
            { type: "failure", stage: "key_fingerprint" }
          );
        }
        return babelHelpers.extends({}, d, {
          keyId: i.keyId,
          keyFingerprint: p,
          identityPublicKey: c.publicKey.slice(),
        });
      } finally {
        c.privateKey.fill(0);
      }
    }
    async function m() {
      var e = await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .getIdentityKeyPair();
      if (e == null) return "identity_unavailable";
      var t = new Uint8Array(e.pubKey),
        n =
          t.length === o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES + 1 &&
          t[0] === u
            ? t.slice(1)
            : t,
        r = new Uint8Array(e.privKey).slice();
      return n.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES ||
        r.length !== o("WAWebGroupRootKeyCrypto").X25519_KEY_BYTES
        ? (r.fill(0), "invalid_identity")
        : { publicKey: n, privateKey: r };
    }
    l.encryptMembershipFormAnswers = c;
  },
  98,
);
